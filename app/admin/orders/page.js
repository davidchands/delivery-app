'use client';

import React from 'react';
import { Menu, ShoppingCart, Bike, History, Home as HomeIcon, Search, Receipt, User, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { usePathname } from 'next/navigation';


const orders = [
  {
    id: "#TM-8821",
    time: "10:45 AM",
    customer: "Juma Rashid",
    status: "Pending",
    items: [
      { vendor: "Mama Fatuma", details: "2x Beef Pilau, 1x Kachumbari", image: "https://images.squarespace-cdn.com/content/v1/5a419c0118b27d418cc2e96f/2e31c7ec-7fc8-49bc-ac51-266cf78f1a65/IMG_0369.jpg" },
      { vendor: "Kahama Fresh Juices", details: "1x Passion Juice Large", image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" }
    ],
    total: "18,500 TZS"
  },
  {
    id: "#TM-8822",
    time: "10:52 AM",
    customer: "Neema Malima",
    status: "Pending",
    items: [
      { vendor: "Central Grill & Pizza", details: "1x BBQ Chicken Pizza", image: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" }
    ],
    total: "22,000 TZS"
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

export default function AdminOrders() {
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
          <ShoppingCart className="text-primary w-6 h-6" />
        </div>
      </header>

      <main className="max-w-[480px] mx-auto px-4 py-6">
        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <Card className="bg-surface border-outline-variant rounded-xl shadow-sm overflow-hidden">
            <CardContent className="p-3">
              <p className="text-[10px] uppercase font-bold text-on-surface-variant mb-1">Orders</p>
              <p className="text-xl font-black text-primary">124</p>
              <div className="text-[10px] text-tertiary mt-1 font-medium">+12% Today</div>
            </CardContent>
          </Card>
          <Card className="bg-surface border-outline-variant rounded-xl shadow-sm overflow-hidden">
            <CardContent className="p-3">
              <p className="text-[10px] uppercase font-bold text-on-surface-variant mb-1">Revenue</p>
              <p className="text-lg font-black text-primary leading-tight">482k</p>
              <div className="text-[10px] text-tertiary mt-1 font-medium">TZS Today</div>
            </CardContent>
          </Card>
          <Card className="bg-surface border-outline-variant rounded-xl shadow-sm overflow-hidden">
            <CardContent className="p-3">
              <p className="text-[10px] uppercase font-bold text-on-surface-variant mb-1">Pending</p>
              <p className="text-xl font-black text-error">18</p>
              <div className="text-[10px] text-on-surface-variant mt-1 font-medium">Urgent Prep</div>
            </CardContent>
          </Card>
        </div>

        {/* Dashboard Tabs */}
        <Tabs defaultValue="pending" className="mb-6">
          <TabsList className="w-full bg-surface-container-low p-1 h-12 rounded-xl grid grid-cols-3 gap-1">
            <TabsTrigger value="pending" className="text-xs font-bold rounded-lg data-[state=active]:bg-[#8069BF] data-[state=active]:text-on-primary cursor-pointer">Pending</TabsTrigger>
            <TabsTrigger value="active" className="text-xs font-bold rounded-lg data-[state=active]:bg-[#8069BF] data-[state=active]:text-on-primary cursor-pointer">Active</TabsTrigger>
            <TabsTrigger value="completed" className="text-xs font-bold rounded-lg data-[state=active]:bg-[#8069BF] data-[state=active]:text-on-primary cursor-pointer">Completed</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Order Cards List */}
        <div className="space-y-4">
          {orders.map((order, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="border-outline-variant overflow-hidden shadow-sm bg-surface">
                <CardContent className="p-0">
                  <div className="p-4 border-b border-outline-variant/40 flex justify-between items-start bg-surface-container-lowest/50">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="secondary" className="text-[10px] font-bold bg-[#b9b0d1] text-primary px-2 py-0.5 rounded-full border-none">{order.id}</Badge>
                        <span className="text-[10px] text-on-surface-variant font-medium flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {order.time}
                        </span>
                      </div>
                      <h3 className="font-bold text-on-surface">{order.customer}</h3>
                    </div>
                    <select className="text-xs font-bold border-none bg-tertiary-fixed text-on-tertiary-fixed rounded-lg focus:ring-0 cursor-pointer py-1.5 pl-2 pr-8 outline-none appearance-none shadow-sm h-8">
                      <option>Pending</option>
                      <option>Preparing</option>
                      <option>Ready</option>
                    </select>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="space-y-4">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex gap-3">
                          <div className="w-12 h-12 rounded-lg bg-surface-container overflow-hidden shrink-0">
                            <img src={item.image} alt={item.vendor} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1">
                            <p className="text-[10px] font-bold text-tertiary uppercase tracking-tighter">{item.vendor}</p>
                            <p className="text-sm font-medium text-on-surface-variant line-clamp-1">{item.details}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="pt-3 border-t border-outline-variant/40 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] text-on-surface-variant font-medium">Total Price</p>
                        <p className="text-lg font-black text-primary leading-none">{order.total}</p>
                      </div>
                      <Button size="sm" className="bg-[#8069BF] hover:bg-[#8069BF]/85 text-on-primary px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 active:scale-95 transition-transform shadow-md h-10">
                        <Bike className="w-4 h-4" />
                        Assign to Rider
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-8 px-2">
          <Button variant="outline" className="w-full sm:w-auto bg-secondary-container/10 text-primary font-bold text-xs px-6 py-5 rounded-full border-primary/20 flex items-center gap-2 hover:bg-secondary-container/20">
            <History className="w-4 h-4" />
            View Order Logs
          </Button>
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