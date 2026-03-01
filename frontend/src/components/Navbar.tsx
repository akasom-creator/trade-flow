'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { 
  LayoutDashboard, 
  Ship, 
  Search, 
  ShieldCheck, 
  FileText, 
  CreditCard, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  TrendingUp,
  Landmark
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/Button';

export function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Export Guide', href: '/export-simplifier', icon: Ship },
    { name: 'Import Predictor', href: '/import-predictor', icon: TrendingUp, tier: 'BASIC' },
    { name: 'Readiness', href: '/readiness', icon: ShieldCheck },
    { name: 'Marketplace', href: '/marketplace', icon: Search },
    { name: 'Credit & Trust', href: '/credit-trust', icon: Landmark, tier: 'BASIC' },
  ];

  const adminItems = [
    { name: 'Platform Admin', href: '/admin', icon: Settings },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded bg-primary flex items-center justify-center">
                <Ship className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-display font-bold text-primary">TradeFlow</span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isPremiumFeature = item.tier && user?.tier === 'FREE';
                return (
                  <Link
                    key={item.href}
                    href={isPremiumFeature ? '/pricing' : item.href}
                    className={cn(
                      'flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors rounded-md',
                      pathname === item.href 
                        ? 'bg-primary/10 text-primary' 
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                      isPremiumFeature && 'opacity-60 cursor-not-allowed'
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {user?.role === 'ADMIN' && adminItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-amber-600 hover:text-amber-700"
              >
                {item.name}
              </Link>
            ))}
            
            {user ? (
              <Button variant="ghost" size="sm" onClick={logout} className="flex items-center gap-2">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm">Sign In</Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">Get Started</Button>
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-muted-foreground hover:bg-accent rounded-md"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border/40 bg-background py-4">
          <div className="space-y-1 px-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 text-base font-medium rounded-md',
                  pathname === item.href 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-muted-foreground hover:bg-accent'
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            ))}
            {user?.role === 'ADMIN' && (
              <Link
                href="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-base font-medium text-amber-600 rounded-md"
              >
                <Settings className="h-5 w-5" />
                Platform Admin
              </Link>
            )}
            <div className="pt-4 flex flex-col gap-2">
              {user ? (
                <Button onClick={logout} className="w-full">Logout</Button>
              ) : (
                <>
                  <Link href="/login" className="w-full">
                    <Button variant="outline" className="w-full">Sign In</Button>
                  </Link>
                  <Link href="/register" className="w-full">
                    <Button className="w-full">Get Started</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
