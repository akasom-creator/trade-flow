'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Globe2, 
  Activity, 
  ArrowUpRight, 
  ArrowDownRight, 
  Calendar,
  Filter,
  Download
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-1 flex items-center gap-3">
            <BarChart3 className="h-8 w-8 text-emerald-500" /> System Analytics
          </h1>
          <p className="text-slate-500 text-sm">Deep intelligence into trade volumes, user growth, and platform performance.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="bg-slate-950 border-slate-800 text-slate-400 hover:text-white gap-2">
            <Download className="h-4 w-4" /> Global Export
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 shadow-lg shadow-emerald-500/20">
            <Calendar className="h-4 w-4" /> Period: Last 30 Days
          </Button>
        </div>
      </div>

      {/* Primary Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-950 border-slate-800/50 shadow-lg text-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                <Globe2 className="h-6 w-6" />
              </div>
              <Badge variant="outline" className="text-[10px] border-emerald-500/20 text-emerald-500 bg-emerald-500/5 gap-1">
                <ArrowUpRight className="h-3 w-3" /> 14.2%
              </Badge>
            </div>
            <div className="text-3xl font-bold font-mono">₦1.24B</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">Total Trade Volume</div>
          </CardContent>
        </Card>

        <Card className="bg-slate-950 border-slate-800/50 shadow-lg text-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500">
                <Users className="h-6 w-6" />
              </div>
              <Badge variant="outline" className="text-[10px] border-emerald-500/20 text-emerald-500 bg-emerald-500/5 gap-1">
                <ArrowUpRight className="h-3 w-3" /> 8.4%
              </Badge>
            </div>
            <div className="text-3xl font-bold font-mono">3,842</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">Registered Entities</div>
          </CardContent>
        </Card>

        <Card className="bg-slate-950 border-slate-800/50 shadow-lg text-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                <Activity className="h-6 w-6" />
              </div>
              <Badge variant="outline" className="text-[10px] border-amber-500/20 text-emerald-500 bg-emerald-500/5 gap-1">
                <ArrowUpRight className="h-3 w-3" /> 22.1%
              </Badge>
            </div>
            <div className="text-3xl font-bold font-mono">94.8%</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">Platform Utilization</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Trade Activity Chart Mockup */}
        <Card className="bg-slate-950 border-slate-800/50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-white text-lg flex items-center gap-2">
               <TrendingUp className="h-4 w-4 text-emerald-500" /> Trade Volume Trends
            </CardTitle>
            <CardDescription className="text-slate-500 text-xs uppercase tracking-tighter">NGN - Billion per Week</CardDescription>
          </CardHeader>
          <CardContent className="pt-6 pb-8">
             <div className="h-64 flex items-end gap-2 px-2">
                {[45, 62, 58, 75, 90, 82, 110, 95, 120, 105, 130, 145].map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                     <div className="relative w-full">
                        <div 
                          className="w-full bg-emerald-500 rounded-t-lg transition-all duration-500 group-hover:bg-emerald-400 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.3)]" 
                          style={{ height: `${val}px`, opacity: 0.4 + (i * 0.05) }} 
                        />
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-[10px] font-mono text-emerald-400 z-10 whitespace-nowrap">
                           ₦{val}M
                        </div>
                     </div>
                  </div>
                ))}
             </div>
             <div className="mt-4 flex justify-between px-2 text-[10px] font-mono text-slate-600 uppercase tracking-widest">
                <span>Week 01</span>
                <span>Week 06</span>
                <span>Week 12</span>
             </div>
          </CardContent>
        </Card>

        {/* Global Distribution Map Mockup */}
        <Card className="bg-slate-950 border-slate-800/50 shadow-lg relative overflow-hidden">
          <CardHeader>
            <CardTitle className="text-white text-lg">Top Regional Markets</CardTitle>
            <CardDescription className="text-slate-500 text-xs">Primary export destinations by volume share.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-6">
             {[
               { region: 'European Union', share: 42, color: 'bg-blue-500' },
               { region: 'Western Africa (ECOWAS)', share: 28, color: 'bg-emerald-500' },
               { region: 'North America', share: 18, color: 'bg-purple-500' },
               { region: 'Asia Pacific', share: 12, color: 'bg-amber-500' },
             ].map((m, i) => (
               <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-slate-300">
                     <span>{m.region}</span>
                     <span className="font-mono text-emerald-500">{m.share}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                     <div className={cn("h-full rounded-full", m.color)} style={{ width: `${m.share}%` }} />
                  </div>
               </div>
             ))}

             <div className="mt-8 p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-between">
                <div>
                   <div className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest mb-1">Intelligence Insight</div>
                   <p className="text-sm text-slate-400">Cocoa exports to Germany increased by 24% following the new protocol deployment.</p>
                </div>
                <div className="h-12 w-12 rounded-full border border-emerald-500/30 flex items-center justify-center bg-emerald-500/10 shrink-0 ml-4 animate-pulse">
                   <TrendingUp className="h-6 w-6 text-emerald-500" />
                </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
