'use client';

import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Utensils, MapPin, Smartphone, Banknote, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

export default function Checkout() {
  const router = useRouter();

  const requestRef = useRef(0);

  const DeliveryMap = dynamic(
    () => import('@/components/DeliveryMap'),
    {
      ssr: false,
    }
  );

  const [position, setPosition] = useState([
    -3.8333,
    32.6000,
  ]);
  
  const [locationText, setLocationText] = useState('');

  const searchLocation = async (query) => {
    if (!query) return;
  
    const requestId = ++requestRef.current;
  
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`
      );
  
      const data = await res.json();
  
      // ❗ ignore outdated responses
      if (requestId !== requestRef.current) return;
  
      if (data?.length > 0) {
        const first = data[0];
  
        setPosition([
          parseFloat(first.lat),
          parseFloat(first.lon),
        ]);
  
        setLocationText(first.display_name);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const hasMounted = useRef(false);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    localStorage.setItem(
      "delivery-location",
      JSON.stringify({
        position,
        address: locationText,
      })
    );
  }, [position, locationText]);

  return (
    <div className="bg-surface min-h-screen pb-32 relative">
      {/* Header */}
      <header className="bg-surface sticky top-0 z-50 flex items-center justify-between px-4 h-16 w-full border-b border-outline-variant shadow-sm">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="hover:bg-surface-container rounded-full transition-colors active:scale-95">
          <ArrowLeft className="text-primary w-6 h-6" />
        </Button>
        <h1 className="text-2xl font-bold text-primary tracking-tight">Checkout</h1>
        <div className="w-10"></div>
      </header>

      <div className="p-4 space-y-8 max-w-[480px] mx-auto">
        {/* Order Summary */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-on-background">Order summary</h2>
          <Card className="bg-surface-container-low border border-outline-variant rounded-xl">
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center gap-2">
                <Utensils className="text-tertiary w-5 h-5" />
                <span className="font-bold text-on-surface">Mama Fatuma's Kitchen</span>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex gap-3">
                    <span className="text-primary font-bold">1x</span>
                    <div>
                      <p className="font-medium">Pilau ya Ng'ombe Extra</p>
                      <p className="text-sm text-on-surface-variant">No onions, extra pepper</p>
                    </div>
                  </div>
                  <span className="font-bold whitespace-nowrap">TZS 12,000</span>
                </div>
                <div className="flex justify-between items-start">
                  <div className="flex gap-3">
                    <span className="text-primary font-bold">2x</span>
                    <div>
                      <p className="font-medium">Fresh Mango Juice</p>
                    </div>
                  </div>
                  <span className="font-bold whitespace-nowrap">TZS 4,000</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="px-1 space-y-2">
            <div className="flex justify-between text-on-surface-variant">
              <span>Subtotal</span>
              <span>TZS 16,000</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Delivery fee</span>
              <span>TZS 1,000</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-outline-variant">
              <span className="text-lg font-bold">Total</span>
              <span className="text-xl font-black text-primary">TZS 17,000</span>
            </div>
          </div>
        </section>

        {/* Contact info */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-on-background">Contact Information</h2>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5 block">Full Name</label>
              <Input 
                placeholder="e.g. Juma Kassim"
                className="w-full h-14 bg-surface-container-lowest border border-outline-variant rounded-xl"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5 block">Phone Number</label>
              <div className="flex gap-2">
                <div className="flex h-14 items-center px-4 bg-surface-container-high border border-outline-variant rounded-xl font-medium text-on-surface">
                  +255
                </div>
                <Input 
                  type="tel" 
                  placeholder="712 345 678"
                  className="flex-1 h-14 bg-surface-container-lowest border border-outline-variant rounded-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Delivery Location */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-on-background">Where should we deliver?</h2>
          <Card className="p-0 relative w-full h-[240px] rounded-xl overflow-hidden border-outline-variant shadow-sm">
            <DeliveryMap
              position={position}
              setPosition={setPosition}
            />
          </Card>
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5 block">Describe your location</label>
            <textarea
              placeholder="Location name or nearby landmark..."
              value={locationText}
              onChange={(e) => {
                const value = e.target.value;
                setLocationText(value);
              
                // debounce-like behavior (simple version)
                if (value.length > 5) {
                  searchLocation(value);
                }
              }}
              className="w-full p-4 bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all min-h-[100px] resize-none outline-none text-sm"
            />
          </div>
        </section>

        {/* Payment Method */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-on-background">Payment method</h2>
          <div className="grid grid-cols-2 gap-3">
            <label className="relative flex flex-col items-center justify-center p-6 border-2 border-[#8069BF] bg-[#8069BF]/5 rounded-xl cursor-pointer">
              <input type="radio" name="payment" className="hidden" defaultChecked />
              <Smartphone className="text-primary w-8 h-8 mb-2" />
              <span className="font-bold text-sm">Mobile Money</span>
              <div className="absolute top-2 right-2">
                <CheckCircle className="text-[#8069BF] w-5 h-5" />
              </div>
            </label>
            <label className="relative flex flex-col items-center justify-center p-6 border-2 border-outline-variant bg-surface rounded-xl cursor-pointer hover:border-primary/50 transition-colors">
              <input type="radio" name="payment" className="hidden" />
              <Banknote className="text-on-surface-variant w-8 h-8 mb-2" />
              <span className="font-bold text-sm">Cash on Delivery</span>
            </label>
          </div>
        </section>
      </div>

      {/* Place Order Button */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto p-4 bg-surface/80 backdrop-blur-md border-t border-outline-variant z-50">
        <Button 
          onClick={() => router.push('/driver')}
          className="w-full h-14 bg-[#8069BF] text-on-primary font-bold text-lg rounded-xl flex items-center justify-center gap-2 shadow-lg hover:bg-[#8069BF]/85"
        >
          Place Order
          <ArrowRight className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}
