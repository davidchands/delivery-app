'use client';

import React from 'react';
import { ArrowLeft, Star, Clock, Plus, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const menuItems = [
  {
    id: 1,
    name: "Pilau King",
    description: "Traditional spiced rice with chicken chunks and salad.",
    price: "TZS 4,500",
    image: "https://swahilifood.com/wp-content/uploads/JPEG-image-4E04-9EAB-62-0-1.webp"
  },
  {
    id: 2,
    name: "Mshikaki Mix",
    description: "3 beef skewers marinated in Mama's secret spices.",
    price: "TZS 3,500",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    name: "Kahama Combo",
    description: "4 Mandazi, and Sweetened Ginger Tea.",
    price: "TZS 2,500",
    image: "https://i.ytimg.com/vi/gpE-I_bbKYE/maxresdefault.jpg"
  },
  {
    id: 4,
    name: "Fresh Passion",
    description: "Hand-squeezed local passion fruit juice, chilled.",
    price: "TZS 1,500",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  }
];

export default function VendorMenu() {
  const router = useRouter();

  return (
    <div className="bg-surface pb-32 min-h-screen">
      {/* Header Image */}
      <header className="relative h-64 w-full">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
          alt="Vendor header" 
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
          <h1 className="text-3xl font-black text-primary tracking-tight mb-2">Mama Africa Kitchen</h1>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            Authentic Kahama flavors delivered to your door. Specializing in slow-cooked stews, charcoal-grilled delights, and traditional Swahili breakfast.
          </p>
          <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-tertiary">
            <span className="flex items-center gap-1.5 leading-none">
              <Star className="w-4 h-4 fill-current pb-0.5" /> 
              4.8 (120+)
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
      <section className="p-4 grid grid-cols-2 gap-4">
        {menuItems.map((item) => (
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
                <div className="mt-auto flex items-center justify-between">
                  <span className="font-bold text-[#8069BF] text-sm">{item.price}</span>
                  <Button size="icon" className="w-8 h-8 rounded-full bg-error text-on-primary hover:bg-error/90 active:scale-90 transition-all">
                    <Plus className="w-5 h-5" />
                  </Button>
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
            <span className="text-[10px] uppercase tracking-widest font-bold opacity-80">1 item</span>
            <span className="font-bold text-lg leading-none">TZS 3,500</span>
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
