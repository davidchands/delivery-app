'use client';

import React from 'react';
import { Menu, ShoppingCart, PlusCircle, MapPin, Utensils, Pencil, Home as HomeIcon, Search, Receipt, User } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { usePathname } from 'next/navigation';

const vendors = [
  {
    name: "Kahama Grill & Bites",
    location: "Market District, Central Kahama",
    items: 42,
    active: true,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Mama Africa Kitchen",
    location: "Southern Bypass Road",
    items: 28,
    active: true,
    image: "https://www.spiceandcolour.com/wp-content/uploads/2020/06/receta-presentacion-biryani-de-pollo-01.jpg"
  },
  {
    name: "The Corner Coffee House",
    location: "Victory Plaza, Floor 1",
    items: 15,
    active: false,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkoUzgtau_qnhxpWwgDyTTPYb7qNSNVLiDyA&s"
  },
  {
    name: "Smokehouse Central",
    location: "Old Town Square",
    items: 31,
    active: true,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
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
    href: '/#search-section',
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

export default function AdminVendors() {
  const pathname = usePathname();
  return (
    <div className="bg-background min-h-screen pb-24">
      {/* Header */}
      <header className="bg-surface border-b border-outline-variant shadow-sm sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 h-16 max-w-[480px] mx-auto w-full">
          <div className="flex items-center gap-3">
            <Menu className="text-primary w-6 h-6" />
            <h1 className="text-2xl font-black text-primary tracking-tight">Tuma</h1>
          </div>
          <div className="relative">
            <ShoppingCart className="text-primary w-6 h-6" />
          </div>
        </div>
      </header>

      <main className="max-w-[480px] mx-auto px-4 pt-6 space-y-6">
        <section className="space-y-4">
          <div>
            <h2 className="text-3xl font-bold text-on-surface leading-tight">Vendor Management</h2>
            <p className="text-on-surface-variant text-sm mt-1">Manage active food partners in Kahama.</p>
          </div>
          <Button 
            className="w-full h-14 bg-[#8069BF] text-primary rounded-xl font-bold flex items-center justify-center gap-2 shadow-md hover:bg-[#8069BF]/85 cursor-pointer"
          >
            <PlusCircle className="w-5 h-5" />
            Add Vendor
          </Button>
        </section>

        <div className="space-y-4">
          {vendors.map((vendor, idx) => (
            <Card 
              key={idx} 
              className={`bg-surface-container-lowest border-outline-variant transition-all hover:shadow-md ${!vendor.active && 'opacity-75'}`}
            >
              <CardContent className="p-0">
                <div className="flex p-4 gap-4">
                  <div className={`w-20 h-20 rounded-lg overflow-hidden shrink-0 ${!vendor.active && 'grayscale'}`}>
                    <img src={vendor.image} alt={vendor.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-bold truncate pr-2">{vendor.name}</h3>
                      <Pencil className="text-on-surface-variant w-4 h-4 cursor-pointer hover:text-primary transition-colors shrink-0" />
                    </div>
                    <div className="flex items-center text-on-surface-variant text-xs gap-1 mt-1">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{vendor.location}</span>
                    </div>
                    <div className="flex items-center text-on-surface-variant text-xs gap-1 mt-1 font-medium">
                      <Utensils className="w-3 h-3" />
                      <span>{vendor.items} Items listed</span>
                    </div>
                  </div>
                </div>
                <div className="px-4 pb-4 flex items-center justify-between gap-3 border-t border-outline-variant/10 pt-4">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Active Status</span>
                    <button className={`w-10 h-5 rounded-full relative transition-colors duration-200 ${vendor.active ? 'bg-[#8069BF]' : 'bg-outline-variant'}`}>
                      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all duration-200 ${vendor.active ? 'left-[22px]' : 'left-0.5'}`}></div>
                    </button>
                  </div>
                  <Button variant={vendor.active ? "secondary" : "ghost"} size="sm" className={`font-bold h-9 rounded-lg text-xs ${vendor.active ? 'bg-secondary-container text-primary' : 'bg-surface-variant text-on-surface-variant'}`}>
                    Manage Menu
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center p-4">
        <div className="bg-surface border border-outline-variant shadow-lg rounded-2xl w-full max-w-[440px] h-20 flex justify-around items-center px-4">

          {navItems.map((item) => {
            const Icon = item.icon;
          
            const isActive = 
              item.href != '/#search-section' &&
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
