'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import api from '@/lib/api';
import { 
  Ship, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldAlert, 
  FileText, 
  Building2, 
  Globe2,
  AlertTriangle,
  Download,
  Plus,
  TrendingUp,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { AIAdvisorCard } from '@/components/dashboard/AIAdvisorCard';

export default function ExportSimplifierPage() {
  const [step, setStep] = useState(1);
  const [products, setProducts] = useState<any[]>([]);
  const [countries, setCountries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [selection, setSelection] = useState({
    productId: '',
    destinationId: '',
    exportMethod: 'SEA' as 'AIR' | 'SEA' | 'LAND'
  });
  
  const [guide, setGuide] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const [pRes, cRes] = await Promise.all([
          api.get('/export-rules/products'),
          api.get('/export-rules/countries')
        ]);
        setProducts(pRes.data);
        setCountries(cRes.data);
      } catch (err) {
        console.error('Failed to fetch simplifier data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const res = await api.post('/export-rules/generate', selection);
      setGuide(res.data);
      setStep(4);
    } catch (err) {
      console.error('Failed to generate guide:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const currentProduct = products.find(p => p.id === selection.productId);
  const currentCountry = countries.find(c => c.id === selection.destinationId);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Ship className="h-10 w-10 text-primary" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-display font-bold">Export Simplifier</h1>
        <p className="text-muted-foreground">Demystifying Nigeria's export process in seconds.</p>
      </div>

      <Card className="border-none shadow-premium overflow-hidden">
        <div className="bg-primary/5 p-4 flex items-center justify-between border-b">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={cn(
                "h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                step >= s ? "bg-primary text-white" : "bg-slate-200 text-slate-500"
              )}>
                {s === 4 && guide ? <CheckCircle2 className="h-5 w-5" /> : s}
              </div>
              <span className={cn(
                "hidden sm:inline text-xs font-semibold uppercase tracking-wider",
                step === s ? "text-primary" : "text-slate-400"
              )}>
                {s === 1 ? 'Product' : s === 2 ? 'Destination' : s === 3 ? 'Method' : 'Guide'}
              </span>
              {s < 4 && <div className="hidden sm:block w-8 md:w-16 h-px bg-slate-200 mx-2" />}
            </div>
          ))}
        </div>

        <CardContent className="p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <h2 className="text-xl font-bold">What are you exporting?</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {products.map((p) => (
                      <div 
                        key={p.id}
                        onClick={() => {
                          setSelection({ ...selection, productId: p.id });
                          setStep(2);
                        }}
                        className={cn(
                          "p-4 rounded-xl border-2 cursor-pointer transition-all hover:bg-slate-50",
                          selection.productId === p.id ? "border-primary bg-primary/5" : "border-slate-100"
                        )}
                      >
                        <div className="font-bold">{p.name}</div>
                        <div className="text-xs text-muted-foreground">HS Code: {p.hsCode}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <h2 className="text-xl font-bold">Where is the destination?</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2">
                    {countries.map((c) => (
                      <div 
                        key={c.id}
                        onClick={() => {
                          setSelection({ ...selection, destinationId: c.id });
                          setStep(3);
                        }}
                        className={cn(
                          "p-4 rounded-xl border-2 cursor-pointer transition-all hover:bg-slate-50",
                          selection.destinationId === c.id ? "border-primary bg-primary/5" : "border-slate-100"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <div className="font-bold">{c.name}</div>
                          {c.hasTradeAgreement && <Globe2 className="h-4 w-4 text-emerald-500" />}
                        </div>
                        <div className="text-xs text-muted-foreground">{c.region}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <Button variant="ghost" onClick={() => setStep(1)} className="mt-4">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-6">
                  <h2 className="text-xl font-bold">Choose shipment method</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { id: 'SEA', label: 'Sea Freight', icon: Ship },
                      { id: 'AIR', label: 'Air Freight', icon: Globe2 },
                      { id: 'LAND', label: 'Land Transport', icon: Building2 },
                    ].map((m) => (
                      <div 
                        key={m.id}
                        onClick={() => setSelection({ ...selection, exportMethod: m.id as any })}
                        className={cn(
                          "p-6 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-center justify-center gap-3",
                          selection.exportMethod === m.id ? "border-primary bg-primary/5" : "border-slate-100"
                        )}
                      >
                        <m.icon className={cn("h-8 w-8", selection.exportMethod === m.id ? "text-primary" : "text-slate-400")} />
                        <span className="font-bold">{m.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-2 font-bold text-sm mb-2 text-primary">
                      <CheckCircle2 className="h-4 w-4" /> Summary
                    </div>
                    <div className="grid grid-cols-2 gap-y-2 text-sm">
                      <span className="text-muted-foreground">Product:</span>
                      <span className="font-medium">{currentProduct?.name}</span>
                      <span className="text-muted-foreground">Destination:</span>
                      <span className="font-medium">{currentCountry?.name}</span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button variant="ghost" onClick={() => setStep(2)}>
                      <ArrowLeft className="mr-2 h-4 w-4" /> Back
                    </Button>
                    <Button className="flex-1" onClick={handleGenerate} isLoading={isGenerating}>
                      Generate Export Guide
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && guide && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-display font-bold text-primary">Generated Export Guide</h2>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" /> PDF
                    </Button>
                    <Link href="/projects/new">
                      <Button size="sm">
                        <Plus className="mr-2 h-4 w-4" /> Start Project
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* AI Market Intelligence */}
                <AIAdvisorCard 
                  type="market-intelligence" 
                  insights={guide.aiMarketIntelligence} 
                  loading={isGenerating}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-slate-50 border-none">
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-center gap-2 text-primary font-bold">
                        <TrendingUp className="h-5 w-5" /> Cost Estimate
                      </div>
                      <div className="text-3xl font-bold">
                        ₦{guide.costEstimate.min.toLocaleString()} - ₦{guide.costEstimate.max.toLocaleString()}
                      </div>
                      <p className="text-xs text-muted-foreground">Approximate total costs excluding duties.</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-50 border-none">
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-center gap-2 text-primary font-bold">
                        <Clock className="h-5 w-5" /> Timeline
                      </div>
                      <div className="text-3xl font-bold">
                        {guide.timelineEstimate.min} - {guide.timelineEstimate.max} Days
                      </div>
                      <p className="text-xs text-muted-foreground">Estimated time from processing to port clearance.</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-primary" /> Required Agencies
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {guide.agencies.map((agency: any, i: number) => (
                      <div key={i} className="p-4 rounded-xl border bg-white flex items-start gap-4 shadow-sm">
                        <div className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                          {i + 1}
                        </div>
                        <div>
                          <div className="font-bold">{agency.name}</div>
                          <div className="text-sm text-muted-foreground">{agency.purpose}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" /> Mandatory Documents
                  </h3>
                  <div className="overflow-hidden border rounded-xl bg-white shadow-sm">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50 border-b">
                        <tr>
                          <th className="px-4 py-3 text-left font-bold">Document Name</th>
                          <th className="px-4 py-3 text-left font-bold">Issuing Body</th>
                          <th className="px-4 py-3 text-right font-bold">Avg. Cost</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y text-xs">
                        {guide.documents.map((doc: any, i: number) => (
                          <tr key={i} className="hover:bg-slate-50 transition-colors">
                            <td className="px-4 py-4 font-medium">{doc.name}</td>
                            <td className="px-4 py-4 text-muted-foreground">{doc.issuingBody}</td>
                            <td className="px-4 py-4 text-right font-bold">₦{doc.avgCost.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {guide.warnings.length > 0 && (
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 space-y-2">
                    <div className="flex items-center gap-2 font-bold">
                      <AlertTriangle className="h-5 w-5" /> Critical Warnings
                    </div>
                    <ul className="list-disc list-inside text-sm space-y-1">
                      {guide.warnings.map((w: string, i: number) => (
                        <li key={i}>{w}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <Button variant="secondary" className="w-full" onClick={() => setStep(1)}>
                  Start New Guide
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}
