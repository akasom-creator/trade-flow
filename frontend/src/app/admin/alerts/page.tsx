'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  Bell, 
  ShieldAlert, 
  AlertTriangle, 
  Info, 
  CheckCircle2, 
  Search, 
  Filter, 
  MoreVertical,
  Settings,
  Mail,
  Zap,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminAlertsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-1 flex items-center gap-3">
            <Bell className="h-8 w-8 text-emerald-500" /> Alert Center
          </h1>
          <p className="text-slate-500 text-sm">Centralized management of security, performance, and system notifications.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="bg-slate-950 border-slate-800 text-slate-400 hover:text-white gap-2">
            <Settings className="h-4 w-4" /> Config Notification
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 shadow-lg shadow-emerald-500/20">
            <CheckCircle2 className="h-4 w-4" /> Mark All as Read
          </Button>
        </div>
      </div>

      {/* Alert Level Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Critical Errors', count: '0', icon: ShieldAlert, color: 'text-red-500', bg: 'bg-red-500/10' },
          { label: 'Security Warnings', count: '12', icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-500/10' },
          { label: 'System Info', count: '48', icon: Info, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Integrity Checks', count: '100%', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
        ].map((a, i) => (
          <Card key={i} className="bg-slate-950 border-slate-800/50 shadow-lg text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                 <div className={cn("p-3 rounded-xl", a.bg, a.color)}>
                    <a.icon className="h-6 w-6" />
                 </div>
                 <div>
                    <div className="text-2xl font-bold font-mono">{a.count}</div>
                    <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{a.label}</div>
                 </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-slate-950 border-slate-800/50 shadow-lg">
        <CardHeader className="border-b border-slate-900 pb-6">
           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4 bg-slate-900/50 p-1 rounded-lg border border-slate-800">
                 <Button variant="ghost" size="sm" className="bg-slate-800 text-white text-[10px] font-bold uppercase tracking-widest px-4">Active Feed</Button>
                 <Button variant="ghost" size="sm" className="text-slate-500 text-[10px] font-bold uppercase tracking-widest px-4">Archived</Button>
                 <Button variant="ghost" size="sm" className="text-slate-500 text-[10px] font-bold uppercase tracking-widest px-4">Security Only</Button>
              </div>
              <div className="flex gap-2">
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input className="pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-emerald-500/50" placeholder="Filter alerts..." />
                 </div>
              </div>
           </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-slate-800">
            {[
              { type: 'SECURITY', message: 'New administrative login detected from whitelisted IP: 192.168.1.45', time: '12m ago', level: 'INFO', icon: ShieldAlert },
              { type: 'SYSTEM', message: 'NG-LGS-01 database replica synchronization completed successfully.', time: '1h ago', level: 'SUCCESS', icon: CheckCircle2 },
              { type: 'WARNING', message: 'API response latency exceeded threshold ( >100ms) for 15s in cluster NG-ABJ.', time: '3h ago', level: 'HIGH', icon: AlertTriangle },
              { type: 'AI_INSIGHT', message: 'New market intelligence rules successfully trained and deployed to Export engine.', time: '5h ago', level: 'MODERATE', icon: Zap },
            ].map((alert, i) => (
              <div key={i} className="group p-5 flex items-start justify-between hover:bg-slate-900/50 transition-colors">
                <div className="flex gap-5">
                   <div className={cn(
                     "h-10 w-10 rounded-xl flex items-center justify-center shrink-0 mt-1",
                     alert.level === 'HIGH' ? 'bg-red-500/10 text-red-500' : 
                     alert.level === 'SUCCESS' ? 'bg-emerald-500/10 text-emerald-500' :
                     alert.level === 'MODERATE' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-500'
                   )}>
                      <alert.icon className="h-5 w-5" />
                   </div>
                   <div className="space-y-1">
                      <div className="flex items-center gap-3">
                         <span className="text-xs font-bold text-slate-200">{alert.message}</span>
                         <Badge variant="outline" className={cn(
                           "text-[9px] uppercase tracking-widest font-bold border-none",
                           alert.level === 'HIGH' ? 'text-red-500 bg-red-500/5' : 
                           alert.level === 'SUCCESS' ? 'text-emerald-500 bg-emerald-500/5' : 'text-slate-500 bg-slate-900'
                         )}>
                           {alert.level}
                         </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] text-slate-500 font-medium uppercase tracking-widest">
                         <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {alert.time}</span>
                         <span>•</span>
                         <span className="text-slate-600">{alert.type} NODE: NG-LGS-01</span>
                      </div>
                   </div>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold uppercase text-slate-400 hover:text-white">Dismiss</Button>
                   <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold uppercase text-emerald-500 hover:bg-emerald-500/5">Investigate</Button>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-slate-900 bg-slate-900/20 text-center">
             <p className="text-[10px] text-slate-600 font-mono uppercase tracking-widest flex items-center justify-center gap-2">
                <ShieldCheck className="h-3 w-3 text-emerald-500/50" /> End-to-End Encrypted Notification Feed
             </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
