'use client';

import React from 'react';
import { Menu, ShoppingCart, Search, Star, MapPin, ArrowRight, Home as HomeIcon, Receipt, User } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { usePathname } from 'next/navigation';


const restaurants = [
  {
    id: 1,
    name: "Kahama Grill House",
    rating: 4.8,
    description: "Authentic charcoal grilled nyama choma and traditional sides.",
    location: "Central District, Kahama",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Mama Ntilie Modern",
    rating: 4.5,
    description: "Elevated traditional Tanzanian home-cooked meals with a modern twist.",
    location: "Main Road Plaza",
    image: "https://www.spiceandcolour.com/wp-content/uploads/2020/06/receta-presentacion-biryani-de-pollo-01.jpg",
  },
  {
    id: 3,
    name: "Sunlight Patisserie",
    rating: 4.9,
    description: "Freshly baked pastries, specialty coffee, and sweet desserts.",
    location: "Northview Towers",
    image: "https://www.spiceandcolour.com/wp-content/uploads/2020/05/chapati-espelta-1.jpg",
  }
];

const navItems = [
  {
    label: 'Home',
    href: '/',
    icon: HomeIcon,
  },
  {
    label: 'Search',
    href: '#search-section',
    icon: Search,
  },
  {
    label: 'Orders',
    href: '/admin/orders',
    icon: Receipt,
  },
  {
    label: 'Profile',
    href: '/admin/vendors',
    icon: User,
  },
];

export default function Home() {
  const pathname = usePathname();

  return (
    <div className="pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant shadow-sm px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Menu className="w-6 h-6 text-[#8069BF]" />
          </Button>
          <h1 className="text-2xl font-black text-[#8069BF] tracking-tight">Tuma</h1>
        </div>
        <div className="relative p-2 cursor-pointer">
          <ShoppingCart className="w-6 h-6 text-primary" />
          <Badge className="absolute top-0 right-0 bg-error text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-surface">2</Badge>
        </div>
      </header>

      <main className="max-w-[480px] mx-auto px-4 pt-6 space-y-8">
        {/* Hero Section */}
        <section className="relative aspect-video rounded-xl overflow-hidden flex flex-col justify-end p-6 group">
          <img 
            src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
            alt="Food spread" 
            className="absolute inset-0 w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="relative z-10">
            <h2 className="text-4xl font-extrabold text-white leading-tight mb-1">Fresh food, delivered fast</h2>
            <p className="text-white font-medium text-md">Order from your favorite local spots</p>
          </div>
        </section>

        {/* Search Bar */}
        <div className="relative">
          <Search id='search-section' className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5 z-10" />
          <Input 
            placeholder="Search for local delicacies..." 
            className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl h-[52px] pl-12 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all shadow-sm"
          />
        </div>

        {/* Nearby Favorites */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold tracking-tight px-1">Nearby Favorites</h3>
          <div className="space-y-6">
            {restaurants.map((restaurant) => (
              <motion.div 
                key={restaurant.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="hover:shadow-md transition-all active:scale-[0.98]"
              >
                <Link href={`/vendor/${restaurant.id}`}>
                  <Card className="p-0 rounded-xl overflow-hidden border-outline-variant">
                    <div className="relative aspect-auto w-full h-56 overflow-hidden">
                      <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
                    </div>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="text-xl font-bold text-[#8069BF]">{restaurant.name}</h4>
                        <Badge className="flex items-center gap-1 bg-[#C9A74D] text-tertiary-fixed px-2 py-0.5 rounded text-xs font-bold border-none">
                          <Star className="w-3 h-3 fill-current" />
                          {restaurant.rating}
                        </Badge>
                      </div>
                      <p className="text-on-surface-variant text-sm line-clamp-1 mb-3">{restaurant.description}</p>
                      <div className="flex items-center justify-between border-t border-outline-variant/30 pt-3">
                        <div className="flex items-center gap-1 text-on-surface-variant text-xs">
                          <MapPin className="w-4 h-4" />
                          <span>{restaurant.location}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[#8069BF] font-bold text-sm">
                          View menu 
                          <ArrowRight className="w-5 h-5" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* Bottom Nav */}

      <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center p-4">
        <div className="bg-surface border border-outline-variant shadow-lg rounded-2xl w-full max-w-[440px] h-20 flex justify-around items-center px-4">

          {navItems.map((item) => {
            const Icon = item.icon;
          
            const isActive = 
              item.href != '#search-section' &&
              pathname === item.href;
          
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex flex-col items-center gap-1
                  px-4 py-2 rounded-xl
                  transition-all duration-200
                
                  ${
                    isActive
                      ? 'text-[#8069BF] bg-[#8069BF]/10'
                      : 'text-gray-500 hover:text-black'
                  }
                `}
              >
                <Icon className="w-6 h-6 transition-colors duration-200" />
                
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  {item.label}
                </span>
              </Link>
            );
          })}

        </div>
      </nav>
    </div>
  );
}
