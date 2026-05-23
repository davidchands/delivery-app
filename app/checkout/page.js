'use client';

import { useState, useCallback, useRef } from 'react';
import { ArrowLeft, Utensils, Smartphone, Banknote, CheckCircle, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useCart } from '@/context/CartContext';
import { LIPA_ACCOUNT } from '@/data/lipaAccounts';
import { vendors } from '@/data/vendors';
import DeliveryLocationPicker from '@/components/DeliveryLocationPicker';
import { calculateDeliveryFee } from '@/lib/deliveryFee';

function parsePrice(price) {
  return Number(price.replace(/[^0-9]/g, ''));
}

function formatPhoneDigits(value) {
  return value.replace(/\D/g, '').slice(0, 9);
}

function getPickupLocations(cart) {
  const vendorIds = [...new Set(cart.map((item) => item.vendorId))];
  return vendorIds
    .map((id) => vendors.find((v) => v.id === id))
    .filter(Boolean)
    .map((vendor) => ({
      vendorId: vendor.id,
      vendorName: vendor.name,
      position: vendor.coordinates,
      address: vendor.location,
    }));
}

export default function Checkout() {
  const router = useRouter();
  const { cart, clearCart } = useCart();

  const deliveryLocationRef = useRef(null);
  const [hasDeliveryLocation, setHasDeliveryLocation] = useState(false);
  const [customerPosition, setCustomerPosition] = useState(null);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('mobile');
  const [senderName, setSenderName] = useState('');

  const subtotal = cart.reduce(
    (sum, item) => sum + parsePrice(item.price) * item.quantity,
    0
  );

  const { deliveryFee, distanceKm } = calculateDeliveryFee(cart, customerPosition);
  const total = subtotal + deliveryFee;

  const itemsByVendor = cart.reduce((groups, item) => {
    const key = item.vendorId;
    if (!groups[key]) {
      groups[key] = { vendorName: item.vendorName, items: [] };
    }
    groups[key].items.push(item);
    return groups;
  }, {});

  const handleLocationChange = useCallback((location) => {
    deliveryLocationRef.current = location;
    setCustomerPosition(location.position);
    setHasDeliveryLocation(!!location.address?.trim());
  }, []);

  const placeOrder = () => {
    const location = deliveryLocationRef.current;
    if (cart.length === 0) return;
    if (!fullName.trim() || phone.length < 9 || !location?.address?.trim()) return;
    if (paymentMethod === 'mobile' && !senderName.trim()) return;

    const { deliveryFee: finalDeliveryFee, distanceKm: finalDistanceKm } =
      calculateDeliveryFee(cart, location.position);
    const finalTotal = subtotal + finalDeliveryFee;

    const order = {
      id: `TM-${Date.now().toString().slice(-6)}`,
      customerName: fullName.trim(),
      phone: `+255 ${phone}`,
      location: {
        position: location.position,
        address: location.address,
      },
      pickups: getPickupLocations(cart),
      cart,
      subtotal,
      deliveryFee: finalDeliveryFee,
      deliveryDistanceKm: finalDistanceKm,
      total: finalTotal,
      paymentMethod,
      ...(paymentMethod === 'mobile' && {
        mobileMoney: {
          lipaNumber: LIPA_ACCOUNT.number,
          accountName: LIPA_ACCOUNT.name,
          senderName: senderName.trim(),
        },
      }),
      ...(paymentMethod === 'cod' && {
        collectAmount: finalTotal,
      }),
    };

    localStorage.setItem('active-order', JSON.stringify(order));
    localStorage.setItem(
      'delivery-location',
      JSON.stringify({
        position: location.position,
        address: location.address,
      })
    );

    clearCart();
    router.push('/driver');
  };

  const canPlaceOrder =
    cart.length > 0 &&
    fullName.trim().length > 0 &&
    phone.length === 9 &&
    hasDeliveryLocation &&
    (paymentMethod === 'cod' || senderName.trim().length > 0);

  return (
    <div className="bg-surface min-h-screen pb-36 relative">
      <header className="bg-surface sticky top-0 z-50 flex items-center justify-between px-4 h-16 w-full border-b border-outline-variant shadow-sm">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
          className="hover:bg-surface-container rounded-full transition-colors active:scale-95"
        >
          <ArrowLeft className="text-primary w-6 h-6" />
        </Button>
        <h1 className="text-2xl font-bold text-primary tracking-tight">Checkout</h1>
        <div className="w-10" />
      </header>

      <div className="p-4 space-y-8 max-w-[480px] mx-auto relative z-0">
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-on-background">Order summary</h2>
          {cart.length === 0 ? (
            <Card className="bg-surface-container-low border border-outline-variant rounded-xl">
              <CardContent className="p-6 text-center text-on-surface-variant">
                Your cart is empty. Add items from a vendor menu first.
              </CardContent>
            </Card>
          ) : (
            Object.values(itemsByVendor).map((group) => (
              <Card
                key={group.vendorName}
                className="bg-surface-container-low border border-outline-variant rounded-xl"
              >
                <CardContent className="p-4 space-y-4">
                  <div className="flex items-center gap-2">
                    <Utensils className="text-tertiary w-5 h-5" />
                    <span className="font-bold text-on-surface">{group.vendorName}</span>
                  </div>
                  <div className="space-y-4">
                    {group.items.map((item) => (
                      <div
                        key={`${item.vendorId}-${item.id}`}
                        className="flex justify-between items-start"
                      >
                        <div className="flex gap-3">
                          <span className="text-primary font-bold">{item.quantity}x</span>
                          <div>
                            <p className="font-medium">{item.name}</p>
                            {item.description && (
                              <p className="text-sm text-on-surface-variant">
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <span className="font-bold whitespace-nowrap">
                          TZS {(parsePrice(item.price) * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))
          )}

          <div className="px-1 space-y-2">
            <div className="flex justify-between text-on-surface-variant">
              <span>Subtotal</span>
              <span>TZS {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>
                Delivery fee
                {hasDeliveryLocation ? (
                  <span className="block text-[11px] font-normal mt-0.5">
                    Distance: {distanceKm} km
                  </span>
                ) : (
                  cart.length > 0 && (
                    <span className="block text-[11px] font-normal mt-0.5">
                      Select delivery location to calculate delivery fee
                    </span>
                  )
                )}
              </span>
              <span className="text-right whitespace-nowrap">
                TZS {deliveryFee.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-outline-variant">
              <span className="text-lg font-bold">Total</span>
              <span className="text-xl font-black text-primary">
                TZS {total.toLocaleString()}
              </span>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-on-background">Contact Information</h2>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5 block">
                Full Name
              </label>
              <Input
                placeholder="e.g. Juma Kassim"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-14 bg-surface-container-lowest border border-outline-variant rounded-xl"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5 block">
                Phone Number
              </label>
              <div className="flex gap-2">
                <div className="flex h-14 items-center px-4 bg-surface-container-high border border-outline-variant rounded-xl font-medium text-on-surface">
                  +255
                </div>
                <Input
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="712 345 678"
                  value={phone}
                  onChange={(e) => setPhone(formatPhoneDigits(e.target.value))}
                  maxLength={9}
                  className="flex-1 h-14 bg-surface-container-lowest border border-outline-variant rounded-xl"
                />
              </div>
              {phone.length > 0 && phone.length < 9 && (
                <p className="text-xs text-on-surface-variant mt-1.5">
                  Enter a 9-digit mobile number (e.g. 712345678)
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-on-background">Where should we deliver?</h2>
          <DeliveryLocationPicker onLocationChange={handleLocationChange} />
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-on-background">Payment method</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMethod('mobile')}
              className={`relative flex flex-col items-center justify-center p-6 border-2 rounded-xl cursor-pointer transition-colors ${
                paymentMethod === 'mobile'
                  ? 'border-[#8069BF] bg-[#8069BF]/5'
                  : 'border-outline-variant bg-surface hover:border-primary/50'
              }`}
            >
              <Smartphone className="text-primary w-8 h-8 mb-2" />
              <span className="font-bold text-sm">Mobile Money</span>
              {paymentMethod === 'mobile' && (
                <div className="absolute top-2 right-2">
                  <CheckCircle className="text-[#8069BF] w-5 h-5" />
                </div>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setPaymentMethod('cod');
                setSenderName('');
              }}
              className={`relative flex flex-col items-center justify-center p-6 border-2 rounded-xl cursor-pointer transition-colors ${
                paymentMethod === 'cod'
                  ? 'border-[#8069BF] bg-[#8069BF]/5'
                  : 'border-outline-variant bg-surface hover:border-primary/50'
              }`}
            >
              <Banknote className="text-on-surface-variant w-8 h-8 mb-2" />
              <span className="font-bold text-sm">Cash on Delivery</span>
              {paymentMethod === 'cod' && (
                <div className="absolute top-2 right-2">
                  <CheckCircle className="text-[#8069BF] w-5 h-5" />
                </div>
              )}
            </button>
          </div>

          {paymentMethod === 'mobile' && (
            <Card className="bg-surface-container-low border border-outline-variant rounded-xl">
              <CardContent className="p-4 space-y-4">
                <div className="rounded-xl bg-[#8069BF]/10 border border-[#8069BF]/20 p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                    Vodacom Lipa Namba
                  </p>
                  <p className="text-2xl font-black text-primary tracking-wide">
                    {LIPA_ACCOUNT.number}
                  </p>
                  <p className="text-sm text-on-surface-variant">
                    Account name:{' '}
                    <span className="font-bold text-on-surface">{LIPA_ACCOUNT.name}</span>
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Pay TZS {total.toLocaleString()} to this Lipa Namba, then enter the sender name below.
                  </p>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5 block">
                    Sender name (as shown on your payment)
                  </label>
                  <Input
                    placeholder="e.g. Juma Kassim"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full h-14 bg-surface-container-lowest border border-outline-variant rounded-xl"
                  />
                  <p className="text-xs text-on-surface-variant mt-1.5">
                    Admin will match this name to your payment before processing the order.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {paymentMethod === 'cod' && (
            <p className="text-sm text-on-surface-variant px-1">
              Pay with cash when your order arrives. The rider will be told how much to collect.
            </p>
          )}
        </section>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto p-4 bg-surface border-t border-outline-variant z-100 shadow-[0_-8px_24px_rgba(26,18,8,0.08)]">
        <Button
          onClick={placeOrder}
          disabled={!canPlaceOrder}
          className="w-full h-14 bg-[#8069BF] text-on-primary font-bold text-lg rounded-xl flex items-center justify-center gap-2 shadow-lg hover:bg-[#8069BF]/85 disabled:opacity-50"
        >
          Place Order
          <ArrowRight className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}
