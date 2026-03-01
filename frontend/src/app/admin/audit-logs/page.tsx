'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  Lock, 
  Terminal, 
  Search, 
  Filter, 
  Download,
  AlertCircle,
  Database,
  History,
  ShieldAlert
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminAuditLogsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-1 flex items-center gap-3">
            <Lock className="h-8 w-8 text-emerald-500" /> Security Audit Archive
          </h1>
          <p className="text-slate-500 text-sm">Immutable records of all administrative and sensitive operations.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="bg-slate-950 border-slate-800 text-slate-400 hover:text-white gap-2">
            <Download className="h-4 w-4" /> Export Ledger
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-950 border-slate-800/50 shadow-lg text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500">
                <Database className="h-6 w-6" />
              </div>
              <div>
                <div className="text-2xl font-bold font-mono">1,402</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Encrypted Entries</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-950 border-slate-800/50 shadow-lg text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <div>
                <div className="text-2xl font-bold font-mono">82</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Admin Actions (24h)</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-950 border-slate-800/50 shadow-lg text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-red-500/10 text-red-500">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div>
                <div className="text-2xl font-bold font-mono">0</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Unauthorized Attempts</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-950 border-slate-800/50 shadow-lg">
        <CardHeader className="border-b border-slate-900 pb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4 bg-slate-900/50 p-1 rounded-lg border border-slate-800">
               <Button variant="ghost" size="sm" className="bg-slate-800 text-white text-[10px] font-bold uppercase tracking-widest px-4">All Logs</Button>
               <Button variant="ghost" size="sm" className="text-slate-500 text-[10px] font-bold uppercase tracking-widest px-4">Admin Ops</Button>
               <Button variant="ghost" size="sm" className="text-slate-500 text-[10px] font-bold uppercase tracking-widest px-4">Security</Button>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input className="pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-emerald-500/50" placeholder="Search traces..." />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-slate-800">
            {[
              { time: '2026-01-10 23:14:02', user: 'admin@tradeflow.ng', action: 'PORT_CONFIG_UPDATE', target: 'NG-LOS-APAPA', status: 'SUCCESS' },
              { time: '2026-01-10 22:45:10', user: 'admin@tradeflow.ng', action: 'USER_KYC_AUTHORIZE', target: 'u-84293', status: 'SUCCESS' },
              { time: '2026-01-10 21:12:33', user: 'SYSTEM', action: 'NODE_AUTO_SCALE', target: 'NG-LGS-01', status: 'INFO' },
              { time: '2026-01-10 19:30:15', user: 'admin@tradeflow.ng', action: 'REVENUE_EXPORT_XLS', target: 'FINANCE_SYSTEM', status: 'SUCCESS' },
            ].map((log, i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-900/50 transition-colors font-mono text-[11px]">
                <div className="flex items-center gap-6">
                   <div className="text-slate-600 w-32">{log.time}</div>
                   <div className="text-emerald-500 font-bold lowercase">{log.user}</div>
                   <div className="text-slate-200">
                     <span className="text-slate-500">ACTED:</span> {log.action}
                   </div>
                   <div className="text-slate-400">
                     <span className="text-slate-500">TARGET:</span> {log.target}
                   </div>
                </div>
                <Badge variant="outline" className={cn(
                  "border-none tracking-widest",
                  log.status === 'SUCCESS' ? 'text-emerald-500 bg-emerald-500/10' : 
                  log.status === 'INFO' ? 'text-blue-500 bg-blue-500/10' : 'text-slate-500'
                )}>
                  {log.status}
                </Badge>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-slate-900 bg-slate-900/20 text-center">
            <Button variant="ghost" size="sm" className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
              Load Deep Archive Intelligence
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
