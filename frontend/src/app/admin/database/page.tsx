'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  Database, 
  Server, 
  Cpu, 
  HardDrive, 
  Activity, 
  RefreshCcw, 
  ShieldCheck, 
  Zap,
  Terminal,
  Layers,
  Container
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminDatabasePage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-1 flex items-center gap-3">
            <Database className="h-8 w-8 text-emerald-500" /> Node Cluster
          </h1>
          <p className="text-slate-500 text-sm">Real-time health monitoring for the TradeFlow Nigeria persistence layer.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="bg-slate-950 border-slate-800 text-slate-400 hover:text-white gap-2">
            <RefreshCcw className="h-4 w-4" /> Resync Nodes
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 shadow-lg shadow-emerald-500/20">
            <ShieldCheck className="h-4 w-4" /> Safety Protocol: ACTIVE
          </Button>
        </div>
      </div>

      {/* Primary Server Status */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Cluster Load', value: '42%', icon: Cpu, trend: 'Stable' },
          { label: 'Active Conn.', value: '184', icon: Activity, trend: '+12' },
          { label: 'Storage Used', value: '1.2 TB', icon: HardDrive, trend: '85% Free' },
          { label: 'Primary Node', value: 'NG-LGS-01', icon: Server, trend: 'MASTER' },
        ].map((s, i) => (
          <Card key={i} className="bg-slate-950 border-slate-800/50 shadow-lg text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                 <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-emerald-500">
                    <s.icon className="h-5 w-5" />
                 </div>
                 <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{s.label}</div>
              </div>
              <div className="text-2xl font-bold font-mono">{s.value}</div>
              <div className="text-[10px] text-emerald-500 font-bold mt-1 uppercase tracking-tighter">{s.trend}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Active Node Map */}
        <Card className="lg:col-span-8 bg-slate-950 border-slate-800/50 shadow-lg">
          <CardHeader className="border-b border-slate-900 pb-6">
            <CardTitle className="text-white text-lg flex items-center gap-2">
               <Layers className="h-4 w-4 text-emerald-500" /> Infrastructure Topology
            </CardTitle>
            <CardDescription className="text-slate-500">Geographic and logical node distribution.</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: 'NG-LGS-01', region: 'Lagos', status: 'ONLINE', role: 'MASTER' },
                  { name: 'NG-ABJ-02', region: 'Abuja', status: 'ONLINE', role: 'REPLICA' },
                  { name: 'NG-PHC-03', region: 'Port Harcourt', status: 'ONLINE', role: 'REPLICA' },
                ].map((node, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 group hover:border-emerald-500/30 transition-all duration-300">
                     <div className="flex justify-between items-start">
                        <div className="h-10 w-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                           <Server className="h-6 w-6 text-slate-500 group-hover:text-emerald-500 transition-colors" />
                        </div>
                        <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded text-[10px] font-bold">
                           <div className="h-1 w-1 rounded-full bg-emerald-500 animate-pulse" />
                           {node.status}
                        </div>
                     </div>
                     <div>
                        <div className="text-lg font-bold text-white">{node.name}</div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{node.region} <span className="mx-1">•</span> {node.role}</div>
                     </div>
                     <div className="pt-2 flex gap-1 items-end h-8">
                        {Array.from({ length: 12 }).map((_, j) => (
                           <div 
                             key={j} 
                             className="flex-1 bg-emerald-500/20 rounded-full group-hover:bg-emerald-500 group-hover:shadow-[0_0_5px_#10b981] transition-all duration-300" 
                             style={{ height: `${20 + Math.random() * 60}%` }} 
                           />
                        ))}
                     </div>
                  </div>
                ))}
             </div>
          </CardContent>
        </Card>

        {/* Console Health */}
        <Card className="lg:col-span-4 bg-slate-950 border-slate-800/50 shadow-lg">
          <CardHeader className="border-b border-slate-900 pb-6">
            <CardTitle className="text-white text-lg flex items-center gap-2">
               <Terminal className="h-4 w-4 text-emerald-500" /> Persistence Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-8">
             <div className="space-y-4">
                <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest">
                   <span className="text-slate-500">Query Latency (Avg)</span>
                   <span className="text-emerald-500 font-bold">12ms</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                   <div className="h-full bg-emerald-500 w-[92%]" />
                </div>
             </div>

             <div className="space-y-4">
                <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest">
                   <span className="text-slate-500">Cache Hit Rate</span>
                   <span className="text-emerald-500 font-bold">94.8%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                   <div className="h-full bg-emerald-500 w-[94.8%]" />
                </div>
             </div>

             <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/10 text-white">
                <div className="flex items-center gap-3 mb-3">
                   <Container className="h-5 w-5 text-amber-500" />
                   <div className="text-[10px] text-amber-500 font-bold uppercase tracking-widest">Container Snapshot</div>
                </div>
                <div className="text-xs text-slate-400 font-medium">Backup cycle completed at 23:00 WAT. Integrity check: 100% verified.</div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
