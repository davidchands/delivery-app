'use client';

import { useState } from 'react';
import { ArrowLeft, Star, Clock, Plus, ShoppingBag, Minus } from 'lucide-react';
import { motion } from 'motion/react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { vendors } from '@/data/vendors';

export default function VendorMenu() {
  const router = useRouter();
  const params = useParams();

  const [cart, setCart] = useState([]);

    // ADD ITEM
  const addToCart = (item) => {
    setCart((prev) => {
      const existingItem = prev.find(
        (cartItem) => cartItem.id === item.id
      );

      // IF ITEM EXISTS → increase quantity
      if (existingItem) {
        return prev.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity: cartItem.quantity + 1,
              }
            : cartItem
        );
      }

      // NEW ITEM
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  // REMOVE ITEM
  const removeFromCart = (itemId) => {
    setCart((prev) => {
      return prev
        .map((item) =>
          item.id === itemId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0);
    });
  };

  // TOTAL PRICE
  const total = cart.reduce((sum, item) => {
    const price = Number(
      item.price.replace(/[^0-9]/g, '')
    );

    return sum + price * item.quantity;
  }, 0);

  // TOTAL ITEMS
  const totalItems = cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);


  // Find the clicked vendor using the URL id
  const vendor = vendors.find(
    (item) => item.id === Number(params.id)
  );

  // Safety check
  if (!vendor) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-bold">
        Vendor not found
      </div>
    );
  }

  return (
    <div className="bg-surface pb-32 min-h-screen">
      {/* Header Image */}
      <header className="relative h-64 w-full">
        <img 
          src={vendor.banner}
          alt={vendor.name} 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/40 via-transparent to-transparent"></div>
        <Button 
          variant="secondary"
          size="icon"
          onClick={() => router.back()}
          className="absolute top-4 left-4 w-10 h-10 bg-surface-bright/90 rounded-full shadow-lg active:scale-90 transition-transform"
        >
          <ArrowLeft className="w-6 h-6 text-on-surface" />
        </Button>
      </header>

      {/* Vendor Info Section */}
      <section className="px-6 -mt-8 relative z-10">
        <div className="bg-surface rounded-t-[2rem] p-6 shadow-[-2px_-12px_24px_rgba(26,18,8,0.04)] border-b border-outline-variant/30">
          <h1 className="text-3xl font-black text-primary tracking-tight mb-2">{vendor.name}</h1>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            {vendor.description}
          </p>
          <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-tertiary">
            <span className="flex items-center gap-1.5 leading-none">
              <Star className="w-4 h-4 fill-current pb-0.5" /> 
              {vendor.rating}
            </span>
            <span className="flex items-center gap-1.5 leading-none">
              <Clock className="w-4 h-4 pb-0.5" /> 
              25-35 min
            </span>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <nav className="sticky top-0 bg-surface z-40 py-4 px-6 overflow-x-auto whitespace-nowrap no-scrollbar border-b border-outline-variant/20 flex gap-2">
        <Button size="sm" className="rounded-full bg-[#8069BF] text-on-primary text-xs font-bold h-9">Popular Items</Button>
        <Button variant="ghost" size="sm" className="rounded-full bg-surface-container-low text-on-surface-variant text-xs font-medium h-9">Swahili Breakfast</Button>
        <Button variant="ghost" size="sm" className="rounded-full bg-surface-container-low text-on-surface-variant text-xs font-medium h-9">Lunch Special</Button>
        <Button variant="ghost" size="sm" className="rounded-full bg-surface-container-low text-on-surface-variant text-xs font-medium h-9">Drinks</Button>
      </nav>

      {/* Menu Grid */}
      <section className="p-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {vendor?.menuItems.map((item) => (
          <motion.div 
            key={item.id}
            whileHover={{ y: -4 }}
            className="group active:scale-[0.98] transition-all"
          >
            <Card className="p-0 rounded-xl overflow-hidden border-outline-variant/30 shadow-sm flex flex-col h-full bg-surface-container-lowest">
              <div className="h-52 w-full relative overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardContent className="p-3 flex flex-col grow">
                <h3 className="text-lg font-bold text-on-surface leading-tight mb-1">{item.name}</h3>
                <p className="text-[11px] text-on-surface-variant line-clamp-2 mb-3 leading-snug">{item.description}</p>
                <div className="mt-auto md:flex items-center justify-between">
                  <span className="font-bold text-[#8069BF] text-sm block mb-3 md:mb-0">{item.price}</span>
                  <div className="flex items-center justify-between gap-2">
                    {/* MINUS BUTTON */}
                    <Button
                      size="icon"
                      onClick={() => removeFromCart(item.id)}
                      className="w-8 h-8 rounded-full bg-gray-200 text-black hover:bg-gray-300 cursor-pointer"
                    >
                      <Minus className="w-4 h-4"/>
                    </Button>

                    {/* QUANTITY */}
                    <span className="font-bold text-sm min-w-[20px] text-center">
                      {cart.find(
                        (cartItem) => cartItem.id === item.id
                      )?.quantity || 0}
                    </span>

                    {/* PLUS BUTTON */}
                    <Button
                      size="icon"
                      onClick={() => addToCart(item)}
                      className="w-8 h-8 rounded-full bg-error text-on-primary hover:bg-error/90 active:scale-90 transition-all cursor-pointer"
                    >
                      <Plus className="w-4 h-4"/>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      {/* Sticky Bottom Cart Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto z-60 px-4 pb-6">
        <div className="bg-[#8069BF] shadow-[0_-4px_24px_rgba(79,55,138,0.2)] rounded-2xl flex items-center justify-between h-16 px-6 text-on-primary">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest font-bold opacity-80">
              {totalItems} item{totalItems !== 1 ? 's' : ''}
            </span>
            <span className="font-bold text-lg leading-none">
              TZS {total.toLocaleString()}
            </span>
          </div>
          <Link 
            href="/checkout"
            className="bg-white text-primary px-6 py-2 rounded-xl font-bold text-sm flex items-center gap-2 active:scale-95 transition-transform"
          >
            View Cart
            <ShoppingBag className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
