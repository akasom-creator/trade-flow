'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Search, UserPlus, MoreVertical, Shield, Mail, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminUsersPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-1">User Directory</h1>
          <p className="text-slate-500 text-sm">Manage access, permissions, and security for all entities.</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 shadow-lg shadow-emerald-500/20">
          <UserPlus className="h-4 w-4" /> Provision New Account
        </Button>
      </div>

      <Card className="bg-slate-950 border-slate-800/50 shadow-lg">
        <CardHeader className="border-b border-slate-900 pb-6 flex flex-row items-center justify-between">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input 
              className="pl-10 bg-slate-900 border-slate-800 focus:ring-emerald-500/50 text-slate-200" 
              placeholder="Filter by name, email, or role..." 
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="bg-slate-900 border-slate-800 text-slate-400">All Roles</Button>
            <Button variant="outline" size="sm" className="bg-slate-900 border-slate-800 text-slate-400">Status: Active</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-[10px] uppercase tracking-widest text-slate-500 font-bold bg-slate-900/50">
                <tr>
                  <th className="px-6 py-4">Entity Identity</th>
                  <th className="px-6 py-4">Access Tier</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Connectivity</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900">
                {[
                  { name: 'Oluwa Cocoa Exp.', email: 'ops@oluwacocoa.com', role: 'EXPORTER', tier: 'PREMIUM', status: 'ACTIVE', lastSeen: '10m ago' },
                  { name: 'Emeka Logistics', email: 'emeka@logistics.ng', role: 'SERVICE_PROVIDER', tier: 'BASIC', status: 'ACTIVE', lastSeen: '2h ago' },
                  { name: 'Hadejia Grain Hub', email: 'admin@hadejiagrain.com', role: 'EXPORTER', tier: 'FREE', status: 'PENDING_KYC', lastSeen: '1d ago' },
                ].map((u, i) => (
                  <tr key={i} className="hover:bg-slate-900/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-emerald-500">
                          {u.name[0]}
                        </div>
                        <div>
                          <div className="font-bold text-slate-200">{u.name}</div>
                          <div className="text-[10px] text-slate-500 font-mono">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className={cn(
                        "text-[10px] uppercase font-bold",
                        u.tier === 'PREMIUM' ? 'border-amber-500/20 text-amber-500 bg-amber-500/5' : 'border-slate-800 text-slate-500'
                      )}>
                        {u.tier}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          u.status === 'ACTIVE' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-amber-500'
                        )} />
                        <span className="text-slate-300 font-medium">{u.status.replace('_', ' ')}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500 text-xs font-mono">
                      {u.lastSeen}
                    </td>
                    <td className="px-6 py-4">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-500 hover:text-white">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
