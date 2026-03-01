'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  ShieldCheck, 
  TrendingUp, 
  Settings, 
  Database, 
  Activity, 
  Lock,
  LogOut,
  Ship,
  Globe2,
  Bell,
  Search,
  AlertTriangle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';

const adminNavItems = [
  { name: 'Command Center', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Identity Audit', href: '/admin/kyc-review', icon: ShieldCheck },
  { name: 'User Management', href: '/admin/users', icon: Users },
  { name: 'Trade Intelligence', href: '/admin/trade-rules', icon: Globe2 },
  { name: 'Security & Logs', href: '/admin/audit-logs', icon: Lock },
  { name: 'System Analytics', href: '/admin/analytics', icon: Activity },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <aside className="w-64 bg-slate-950 text-slate-300 flex flex-col h-screen sticky top-0 border-r border-slate-800">
      {/* Brand */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="h-9 w-9 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <ShieldCheck className="h-6 w-6 text-slate-950" />
        </div>
        <div>
          <span className="text-xl font-display font-bold text-white block">TradeFlow</span>
          <span className="text-[10px] uppercase tracking-widest text-emerald-500 font-bold">Admin Authority</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 mt-4">
        <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold px-3 mb-3">Principal Controls</div>
        {adminNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group text-sm font-medium",
                isActive 
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]" 
                  : "hover:bg-slate-900 hover:text-white"
              )}
            >
              <item.icon className={cn(
                "h-4 w-4 transition-colors",
                isActive ? "text-emerald-400" : "text-slate-500 group-hover:text-slate-300"
              )} />
              {item.name}
              {isActive && (
                <div className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
              )}
            </Link>
          );
        })}

        <div className="pt-8 text-[10px] uppercase tracking-widest text-slate-500 font-bold px-3 mb-3">Data & Health</div>
        <Link href="/admin/database" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-900 transition-colors">
          <Database className="h-4 w-4 text-slate-500" />
          Node Cluster
        </Link>
        <Link href="/admin/alerts" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-900 transition-colors">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          Alert Center
          <span className="ml-auto h-4 w-4 rounded-full bg-amber-500/20 text-amber-500 text-[10px] flex items-center justify-center font-bold">3</span>
        </Link>
      </nav>

      {/* User Area */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/50">
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-400 hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/5"
        >
          <LogOut className="h-4 w-4" />
          Terminal Exit
        </button>
      </div>
    </aside>
  );
}
