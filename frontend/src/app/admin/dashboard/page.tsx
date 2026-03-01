'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import api from '@/lib/api';
import { 
  Users, 
  ShieldCheck, 
  FileCheck, 
  AlertTriangle, 
  TrendingUp, 
  ArrowUpRight,
  Settings,
  Bell,
  Search,
  Activity
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalUsers: 1240,
    pendingKYC: 28,
    activeDisputes: 5,
    dailyVolume: 14500000
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-1">Command Overview</h1>
          <p className="text-slate-500 text-sm">Real-time status of the TradeFlow Nigeria ecosystem.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-white gap-2">
            <Bell className="h-4 w-4" /> System Alerts
          </Button>
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 shadow-lg shadow-emerald-500/20">
            <TrendingUp className="h-4 w-4" /> Market Report
          </Button>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Traders', value: stats.totalUsers, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10', trend: '+12%' },
          { label: 'KYC Queue', value: stats.pendingKYC, icon: ShieldCheck, color: 'text-amber-500', bg: 'bg-amber-500/10', trend: '-5%' },
          { label: 'Daily Volume', value: `₦${(stats.dailyVolume / 1000000).toFixed(1)}M`, icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-500/10', trend: '+8%' },
          { label: 'Conflicts', value: stats.activeDisputes, icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-500/10', trend: 'Stable' },
        ].map((stat, i) => (
          <Card key={i} className="bg-slate-950 border-slate-800/50 shadow-lg group hover:border-emerald-500/30 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={cn("p-2.5 rounded-xl", stat.bg, stat.color)}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className={cn(
                  "text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1",
                  stat.trend.startsWith('+') ? 'bg-emerald-500/10 text-emerald-500' : 
                  stat.trend.startsWith('-') ? 'bg-red-500/10 text-red-500' : 'bg-slate-800 text-slate-400'
                )}>
                  <ArrowUpRight className={cn("h-3 w-3", !stat.trend.startsWith('+') && "hidden")} />
                  {stat.trend}
                </div>
              </div>
              <div className="text-3xl font-bold text-white group-hover:text-emerald-400 transition-colors">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Verification Center */}
        <Card className="lg:col-span-7 bg-slate-950 border-slate-800/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-900 pb-6">
            <div>
              <CardTitle className="text-lg text-white">Verification Engine</CardTitle>
              <CardDescription className="text-slate-500">Entities requiring authorization (Level 2/3).</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-emerald-500 hover:text-emerald-400 hover:bg-emerald-500/5">View Terminal</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-900">
              {[
                { name: 'Oluwa Cocoa Exp.', type: 'CORPORATE', date: '2h ago', status: 'PENDING', docs: ['CAC', 'Tax ID'] },
                { name: 'Northern Grain Ltd', type: 'CORPORATE', date: '5h ago', status: 'PENDING', docs: ['CAC', 'NIPC'] },
                { name: 'Emeka Logistics', type: 'INDIVIDUAL', date: '1d ago', status: 'REVIEWING', docs: ['NIN', 'Passport'] },
                { name: 'Ayo Fabrics', type: 'INDIVIDUAL', date: 'Just now', status: 'PENDING', docs: ['NIN', 'Selfie'] },
                { name: 'Mega Spare Parts', type: 'CORPORATE', date: 'Just now', status: 'PENDING', docs: ['CAC', 'Business ID'] },
              ].map((req, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-900/50 transition-colors group/row">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-emerald-500 text-sm group-hover/row:border-emerald-500/50 transition-all">
                      {req.name[0]}
                    </div>
                    <div>
                      <div className="font-bold text-slate-200">{req.name}</div>
                      <div className="flex items-center gap-2">
                        <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{req.type} <span className="mx-1">•</span> {req.date}</div>
                        <div className="flex gap-1">
                          {req.docs.map(doc => (
                            <span key={doc} className="text-[8px] bg-slate-800 text-slate-400 px-1 rounded uppercase font-bold">{doc}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className={cn(
                      "text-[10px]",
                      req.status === 'PENDING' ? "border-amber-500/20 text-amber-500 bg-amber-500/5" : "border-blue-500/20 text-blue-500 bg-blue-500/5"
                    )}>
                      {req.status}
                    </Badge>
                    <Button size="sm" variant="outline" className="h-8 text-[10px] border-slate-800 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-500/5 uppercase font-bold tracking-tighter">
                      Review Docs
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Monitoring */}
        <Card className="lg:col-span-5 bg-slate-950 border-slate-800/50 shadow-lg">
          <CardHeader className="border-b border-slate-900 pb-6">
            <CardTitle className="text-lg text-white font-mono flex items-center gap-2">
              <Activity className="h-4 w-4 text-emerald-500" /> SYSTEM.HEALTH_METRICS
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-8">
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest">
                <span className="text-slate-500">API Response Latency</span>
                <span className="text-emerald-500 font-bold">24ms <span className="text-slate-600 mx-1">/</span> STABLE</span>
              </div>
              <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 shadow-[0_0_10px_#10b981] w-[98%]" />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest">
                <span className="text-slate-500">Core DB Throughput</span>
                <span className="text-amber-500 font-bold">42% <span className="text-slate-600 mx-1">/</span> MODERATE</span>
              </div>
              <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 shadow-[0_0_10px_#f59e0b] w-[42%]" />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-white flex items-center justify-between">
              <div className="space-y-1">
                 <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Global Compute</div>
                 <div className="text-sm font-bold flex items-center gap-2 text-emerald-400">
                   <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                   12 Cluster Nodes Active
                 </div>
              </div>
              <div className="flex gap-1.5 items-end">
                {[12, 18, 14, 22, 16, 20, 18, 24].map((h, i) => (
                  <div 
                    key={i} 
                    className="w-1.5 bg-emerald-500 rounded-full transition-all duration-300" 
                    style={{ height: `${h}px`, opacity: 0.3 + (i * 0.1) }} 
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
