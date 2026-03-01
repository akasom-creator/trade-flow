'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  Globe2, 
  Map, 
  Plus, 
  FileText, 
  Zap, 
  ShieldCheck,
  TrendingDown,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminTradeRulesPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-1 flex items-center gap-3">
            <Globe2 className="h-8 w-8 text-emerald-500" /> Trade Intelligence Engine
          </h1>
          <p className="text-slate-500 text-sm">Configure global trade rules, HS codes, and import/export requirements.</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 shadow-lg shadow-emerald-500/20">
          <Plus className="h-4 w-4" /> Add New Rule Domain
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-slate-950 border-slate-800/50 shadow-lg">
          <CardHeader className="border-b border-slate-900 pb-6">
            <CardTitle className="text-lg text-white">Active Requirement Models</CardTitle>
            <CardDescription className="text-slate-500">Currently active matching rules for the Export Simplifier engine.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-800">
              {[
                { name: 'EU Food Safety Compliance', code: 'RULES_v2.4', coverage: '34 Products', status: 'LIVE' },
                { name: 'China Agricultural Import Protocol', code: 'RULES_v1.9', coverage: '12 Products', status: 'LIVE' },
                { name: 'US FDA Registration Guideline', code: 'RULES_v3.1', coverage: '52 Products', status: 'DRAFT' },
              ].map((rule, i) => (
                <div key={i} className="p-5 flex items-center justify-between hover:bg-slate-900/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-xl bg-slate-900 border border-emerald-500/20 flex items-center justify-center">
                      <FileText className="h-5 w-5 text-emerald-500" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-200">{rule.name}</div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">SHA-256: {rule.code} <span className="mx-1">•</span> {rule.coverage}</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline" className={cn(
                      "text-[10px] border-none",
                      rule.status === 'LIVE' ? 'text-emerald-500 bg-emerald-500/10' : 'text-slate-500 bg-slate-900'
                    )}>
                      {rule.status}
                    </Badge>
                    <Button variant="ghost" size="sm" className="h-8 text-slate-500 hover:text-white">Configure</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-950 border-slate-800/50 shadow-lg h-fit">
          <CardHeader className="border-b border-slate-900 pb-6">
            <CardTitle className="text-lg text-white">Rule Deployment Status</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
             <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
               <div className="flex items-center justify-between">
                 <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Global Sync State</div>
                 <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
               </div>
               <div className="text-sm font-bold text-slate-200">98.4% Synchronization</div>
               <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                 <div className="h-full bg-emerald-500 w-[98.4%]" />
               </div>
             </div>

             <div className="space-y-4 pt-2">
               <h4 className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Rapid Actions</h4>
               <Button className="w-full justify-between bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white group">
                  HS Code Dictionary <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-emerald-500 transition-colors" />
               </Button>
               <Button className="w-full justify-between bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white group">
                  Market Entry Matrix <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-emerald-500 transition-colors" />
               </Button>
               <Button className="w-full justify-between bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white group">
                  Duty Rate Update <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-emerald-500 transition-colors" />
               </Button>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
