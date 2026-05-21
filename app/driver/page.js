'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState, useMemo } from 'react';
import { ArrowLeft, ShoppingCart, Info, Navigation, User, Phone, Utensils, Home, Banknote, CheckCircle, Smartphone } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const DriverMap = dynamic(() => import('@/components/DriverMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-surface-container-low text-sm text-on-surface-variant">
      Loading route...
    </div>
  ),
});

function groupCartByVendor(cart) {
  return cart.reduce((groups, item) => {
    const key = item.vendorId;
    if (!groups[key]) {
      groups[key] = { vendorName: item.vendorName, items: [] };
    }
    groups[key].items.push(item);
    return groups;
  }, {});
}

export default function DriverOrder() {
  const router = useRouter();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem('active-order');
    if (data) {
      setOrder(JSON.parse(data));
    }
  }, []);

  const dropoff = order?.location ?? {
    position: [-3.8333, 32.6],
    address: '',
  };

  const pickups = order?.pickups ?? [];
  const vendorGroups = order?.cart ? groupCartByVendor(order.cart) : {};
  const isCashOrder = order?.paymentMethod === 'cod';

  const mapKey = useMemo(
    () =>
      JSON.stringify({
        pickups: pickups.map((p) => p.position),
        dropoff: dropoff.position,
      }),
    [pickups, dropoff.position]
  );

  return (
    <div className="bg-surface min-h-screen pb-32">
      <nav className="bg-surface sticky top-0 z-50 flex items-center justify-between px-4 h-16 max-w-[480px] mx-auto w-full border-b border-outline-variant shadow-sm">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="rounded-full active:scale-90 transition-transform"
          >
            <ArrowLeft className="text-primary w-6 h-6" />
          </Button>
          <span className="text-2xl font-black text-primary tracking-tight">Tuma</span>
        </div>
        <div className="flex items-center gap-3">
          <Badge
            variant="outline"
            className="text-on-surface-variant font-medium text-[10px] border-outline-variant/30 px-2 py-0.5"
          >
            {order ? `Active Order ${order.id}` : 'No active order'}
          </Badge>
          <ShoppingCart className="text-primary w-5 h-5" />
        </div>
      </nav>

      <main className="max-w-[480px] mx-auto px-4 py-6 space-y-6">
        {isCashOrder && order.collectAmount != null && (
          <Card className="bg-[#e6c87a] text-on-tertiary-fixed border border-[#5e4d20] shadow-sm overflow-hidden">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Banknote size={35} className="text-tertiary fill-tertiary-container" />
                <span className="font-bold text-xl">
                  Collect TZS {order.collectAmount.toLocaleString()} cash
                </span>
              </div>
              <Info className="w-5 h-5 opacity-60" />
            </CardContent>
          </Card>
        )}

        {order?.paymentMethod === 'mobile' && (
          <Card className="bg-surface-container-low border border-outline-variant shadow-sm overflow-hidden">
            <CardContent className="p-4 flex items-center gap-3">
              <Smartphone className="text-primary w-8 h-8 shrink-0" />
              <div>
                <p className="font-bold text-on-surface">Paid via Mobile Money</p>
                <p className="text-sm text-on-surface-variant">
                  Sender: {order.mobileMoney?.senderName || '—'} — no cash to collect
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="map-contained relative w-full h-56 rounded-2xl overflow-hidden shadow-md border border-outline-variant">
          <DriverMap key={mapKey} pickups={pickups} dropoff={dropoff} />
          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-primary flex items-center gap-1.5 shadow-sm z-10 pointer-events-none">
            <Navigation className="w-3.5 h-3.5" />
            {pickups.length > 0
              ? `${pickups.length} pickup${pickups.length > 1 ? 's' : ''} → customer`
              : 'Delivery route'}
          </div>
        </div>

        <Card className="rounded-2xl shadow-[0_2px_12px_rgba(26,18,8,0.08)] border-outline-variant overflow-hidden">
          <CardContent className="p-5 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center text-primary">
                <User className="w-8 h-8" />
              </div>
              <div className="min-w-0">
                <h2 className="text-xl font-bold leading-tight truncate">
                  {order?.customerName || 'Customer'}
                </h2>
                <p className="text-on-surface-variant text-sm">
                  {order?.phone || '—'}
                </p>
              </div>
            </div>
            {order?.phone && (
              <Button
                asChild
                size="icon"
                className="w-14 h-14 rounded-full bg-[#8069BF] text-white shadow-md hover:bg-primary/95 active:scale-90 transition-all"
              >
                <a href={`tel:${order.phone.replace(/\s/g, '')}`}>
                  <Phone className="w-6 h-6 fill-current" />
                </a>
              </Button>
            )}
          </CardContent>
        </Card>

        <section className="space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2 px-1">
            <Utensils className="text-primary w-5 h-5" />
            Pickup Points
          </h3>
          {Object.keys(vendorGroups).length === 0 ? (
            <p className="text-sm text-on-surface-variant px-1">
              No pickup details yet. Place an order from checkout first.
            </p>
          ) : (
            <div className="space-y-4">
              {Object.values(vendorGroups).map((group, index) => (
                <Card
                  key={group.vendorName}
                  className={`bg-surface-container-low border-l-4 shadow-sm border-y-outline-variant border-r-outline-variant rounded-xl overflow-hidden ring-0 ${
                    index === 0 ? 'border-l-primary' : 'border-l-outline'
                  }`}
                >
                  <CardContent className="p-4 flex gap-4">
                    <div className="flex flex-col items-center gap-1.5 shrink-0">
                      <div
                        className={`w-2.5 h-2.5 rounded-full ${
                          index === 0 ? 'bg-primary ring-2 ring-primary/20' : 'bg-outline'
                        }`}
                      />
                      {index < Object.values(vendorGroups).length - 1 && (
                        <div className="w-px h-full bg-outline-variant border-dashed border-l" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-bold text-on-surface truncate">
                          {group.vendorName}
                        </h4>
                        <Badge className="text-[10px] bg-primary-fixed text-primary px-2 py-0.5 rounded-full font-bold uppercase border-none whitespace-nowrap">
                          Pickup
                        </Badge>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <Badge
                            key={`${item.vendorId}-${item.id}`}
                            variant="outline"
                            className="text-[11px] bg-white border-outline-variant px-2.5 py-1 rounded text-on-surface-variant font-medium"
                          >
                            {item.quantity}x {item.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2 px-1">
            <Home className="text-error w-5 h-5" />
            Delivery Destination
          </h3>
          <Card className="bg-white rounded-2xl shadow-sm border-outline-variant">
            <CardContent className="p-5 flex gap-4">
              <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center text-error shrink-0">
                <Home className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold">Delivery Destination</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {dropoff.address || 'No address provided'}
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto p-4 bg-surface/90 backdrop-blur-md z-100 border-t border-outline-variant/10">
        <Button className="w-full h-16 bg-[#8069BF] text-white rounded-xl font-bold text-lg shadow-lg active:scale-[0.98] transition-transform flex items-center justify-center gap-3 hover:bg-primary/95">
          <CheckCircle className="w-6 h-6" />
          I&apos;ve picked up
        </Button>
      </div>
    </div>
  );
}
