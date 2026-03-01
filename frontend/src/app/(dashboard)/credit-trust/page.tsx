'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  BarChart3, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  CreditCard, 
  Building2, 
  ShieldCheck,
  History,
  TrendingUp,
  Landmark,
  Plus,
  User,
  Clock
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/Dialog';
import KYCForm from '@/components/kyc/KYCForm';

export default function FinancialsPage() {
  const [balance, setBalance] = useState(1240500);
  const [kycOpen, setKycOpen] = useState(false);
  const [transactions, setTransactions] = useState([
    { id: '1', date: '2026-01-08', type: 'ESCROW_RELEASE', amount: 450000, status: 'COMPLETED', party: 'Lagos Logistics Ltd' },
    { id: '2', date: '2026-01-05', type: 'SUBSCRIPTION', amount: -15000, status: 'COMPLETED', party: 'TradeFlow Nigeria' },
    { id: '3', date: '2026-01-02', type: 'ESCROW_FUNDING', amount: -800000, status: 'PENDING', party: 'Kano Warehouse' },
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Credit & Trust</h1>
          <p className="text-muted-foreground">Manage your trade finance, escrow, and reputation score.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <History className="h-4 w-4" /> Statements
          </Button>
          <Button className="gap-2" onClick={() => setKycOpen(true)}>
            <ShieldCheck className="h-4 w-4" /> Upgrade Verification
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Add Funds
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-primary text-white border-none shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl font-display" />
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-primary-foreground/70 mb-2">
              <Wallet className="h-4 w-4" /> Available Balance
            </div>
            <div className="text-4xl font-bold mb-6">₦{balance.toLocaleString()}</div>
            <div className="flex gap-2">
               <Button variant="secondary" size="sm" className="flex-1">Withdraw</Button>
               <Button variant="secondary" size="sm" className="flex-1 bg-white/20 hover:bg-white/30 text-white border-none">Transfer</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-muted-foreground mb-4">
              <ShieldCheck className="h-4 w-4 text-emerald-500" /> Trust Score
            </div>
            <div className="flex items-end gap-2">
              <div className="text-4xl font-bold">782</div>
              <div className="text-emerald-500 text-sm font-bold flex items-center mb-1">
                <ArrowUpRight className="h-4 w-4" /> +12
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Top 15% of verified traders</p>
            <div className="mt-4 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
               <div className="h-full bg-emerald-500 w-[78.2%]" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-muted-foreground mb-4">
              <Landmark className="h-4 w-4 text-amber-500" /> Active Escrow
            </div>
            <div className="text-4xl font-bold">₦800,000</div>
            <p className="text-xs text-muted-foreground mt-2">1 transaction in verification</p>
            <Button variant="link" size="sm" className="px-0 mt-2 text-primary">View Escrow Ledger</Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {transactions.map((tx) => (
                  <div key={tx.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "h-10 w-10 rounded-full flex items-center justify-center",
                        tx.amount > 0 ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-600"
                      )}>
                        {tx.amount > 0 ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                      </div>
                      <div>
                        <div className="font-bold text-sm">{tx.party}</div>
                        <div className="text-xs text-muted-foreground">{tx.type.replace('_', ' ')} • {new Date(tx.date).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={cn("font-bold text-sm", tx.amount > 0 ? "text-emerald-600" : "text-slate-900")}>
                        {tx.amount > 0 ? '+' : ''}₦{Math.abs(tx.amount).toLocaleString()}
                      </div>
                      <div className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider inline-block",
                        tx.status === 'COMPLETED' ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                      )}>
                        {tx.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardHeader className="py-4 border-t">
              <Button variant="ghost" className="w-full text-xs" size="sm">View Full History</Button>
            </CardHeader>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-slate-900 text-white">
            <CardHeader>
              <CardTitle className="text-base text-white">Identity Verification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl border border-slate-700 bg-slate-800 flex items-center justify-between pointer-cursor group hover:border-emerald-500/50 transition-all" onClick={() => setKycOpen(true)}>
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-emerald-400" />
                  <div>
                    <div className="text-sm font-bold">Individual Tier</div>
                    <div className="text-[10px] text-slate-400 uppercase">Verification Level 1</div>
                  </div>
                </div>
                <div className="text-[10px] font-bold text-slate-500 uppercase">Basic</div>
              </div>
              <p className="text-[10px] text-slate-400 px-1">Upgrade to "Trade Verified" by providing your NIN and ID documents to unlock escrow services.</p>
              <Button variant="outline" className="w-full border-slate-700 hover:bg-slate-800 text-slate-300 gap-2" onClick={() => setKycOpen(true)}>
                <ShieldCheck className="h-4 w-4" /> Start Verification
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-slate-900 text-white">
            <CardHeader>
              <CardTitle className="text-base text-white">Quick Payment Methods</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl border border-slate-700 bg-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-blue-400" />
                  <div>
                    <div className="text-sm font-bold">•••• 4242</div>
                    <div className="text-[10px] text-slate-400 uppercase">Visa Credit Card</div>
                  </div>
                </div>
                <div className="text-[10px] font-bold text-emerald-500 uppercase">Primary</div>
              </div>
              <Button variant="outline" className="w-full border-slate-700 hover:bg-slate-800 text-slate-300">
                + Add New Card
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={kycOpen} onOpenChange={setKycOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-slate-50 border-none p-0">
          <KYCForm onSuccess={() => setTimeout(() => setKycOpen(false), 3000)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
