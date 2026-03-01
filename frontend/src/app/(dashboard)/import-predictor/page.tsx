'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import api from '@/lib/api';
import { 
  TrendingUp, 
  Landmark, 
  Ship, 
  Calculator, 
  AlertCircle, 
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

interface Port {
  id: string;
  name: string;
  code: string;
}

interface PredictionResult {
  dutyEstimate: number;
  vatEstimate: number;
  totalLandedCost: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  requiredDocuments: string[];
  recommendations: string[];
}

export default function ImportPredictorPage() {
  const [ports, setPorts] = useState<Port[]>([]);
  const [isLoadingPorts, setIsLoadingPorts] = useState(true);
  const [isPredicting, setIsPredicting] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const [formData, setFormData] = useState({
    productName: '',
    hsCode: '',
    originCountry: '',
    portId: '',
    fobValue: '',
    freightCost: '',
    insuranceCost: '',
  });

  useEffect(() => {
    const fetchPorts = async () => {
      try {
        const res = await api.get('/import-rules/ports');
        setPorts(res.data);
      } catch (err) {
        console.error('Failed to fetch ports');
      } finally {
        setIsLoadingPorts(false);
      }
    };
    fetchPorts();
  }, []);

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPredicting(true);
    try {
      const res = await api.post('/import-rules/predict', {
        ...formData,
        fobValue: parseFloat(formData.fobValue),
        freightCost: parseFloat(formData.freightCost),
        insuranceCost: parseFloat(formData.insuranceCost),
      });
      setResult(res.data);
    } catch (err: any) {
      console.error('Prediction failed', err.response?.data);
    } finally {
      setIsPredicting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Import Predictor</h1>
          <p className="text-muted-foreground">Estimate duties, taxes, and landed costs for Nigerian imports.</p>
        </div>
        <Badge variant="secondary" className="bg-amber-100 text-amber-700 hover:bg-amber-100 w-fit">
          <Zap className="h-3 w-3 mr-1" /> Premium Feature
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Form */}
        <div className="lg:col-span-5">
          <Card className="shadow-premium border-none sticky top-24">
            <CardHeader>
              <CardTitle className="text-xl">Consignment Details</CardTitle>
              <CardDescription>Enter your shipment information to calculate estimates.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePredict} className="space-y-5">
                <div className="space-y-4">
                  <Input 
                    label="Product Name" 
                    placeholder="e.g. Solar Panels" 
                    value={formData.productName}
                    onChange={(e) => setFormData({...formData, productName: e.target.value})}
                    required
                  />
                  
                  <Input 
                    label="HS Code (Optional)" 
                    placeholder="8541.43.00.00" 
                    value={formData.hsCode}
                    onChange={(e) => setFormData({...formData, hsCode: e.target.value})}
                  />

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Destination Port</label>
                    <select 
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      value={formData.portId}
                      onChange={(e) => setFormData({...formData, portId: e.target.value})}
                      required
                    >
                      <option value="">Select a port...</option>
                      {ports.map((port) => (
                        <option key={port.id} value={port.id}>{port.name} ({port.code})</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Input 
                      label="FOB Value ($)" 
                      type="number" 
                      placeholder="5000" 
                      value={formData.fobValue}
                      onChange={(e) => setFormData({...formData, fobValue: e.target.value})}
                      required
                    />
                    <Input 
                      label="Freight ($)" 
                      type="number" 
                      placeholder="850" 
                      value={formData.freightCost}
                      onChange={(e) => setFormData({...formData, freightCost: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full h-11" isLoading={isPredicting}>
                  Generate Prediction
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Results Visualization */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="h-full min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed rounded-3xl p-12 text-center bg-slate-50/50"
              >
                <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center mb-6">
                  <Calculator className="h-10 w-10 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">Ready to Calculate</h3>
                <p className="text-muted-foreground max-w-xs mx-auto">Fill in the details to the left to see landed cost estimates and risk analysis.</p>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="bg-primary text-white border-none shadow-lg">
                    <CardContent className="p-6">
                      <div className="text-xs text-primary-foreground/80 uppercase tracking-widest font-bold mb-1">Total Landed Cost (Est.)</div>
                      <div className="text-3xl font-bold">₦{result.totalLandedCost.toLocaleString()}</div>
                      <div className="mt-4 flex items-center gap-2 text-xs text-primary-foreground/70">
                        <TrendingUp className="h-3 w-3" /> Includes Duty, VAT & Surcharges
                      </div>
                    </CardContent>
                  </Card>

                  <Card className={cn(
                    "border-none shadow-lg text-white",
                    result.riskLevel === 'LOW' ? 'bg-emerald-600' : result.riskLevel === 'MEDIUM' ? 'bg-amber-600' : 'bg-red-600'
                  )}>
                    <CardContent className="p-6">
                      <div className="text-xs text-white/80 uppercase tracking-widest font-bold mb-1">Risk Profile</div>
                      <div className="text-3xl font-bold flex items-center gap-2">
                        {result.riskLevel}
                        {result.riskLevel === 'LOW' && <ShieldCheck className="h-6 w-6" />}
                      </div>
                      <div className="mt-4 text-xs text-white/70">
                        Based on product type and origin.
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Calculation Table */}
                <Card className="shadow-premium border-none">
                  <CardHeader>
                    <CardTitle className="text-lg">Financial Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y text-sm">
                      <div className="p-4 flex justify-between">
                        <span className="text-muted-foreground">Import Duty (Est.)</span>
                        <span className="font-bold">₦{result.dutyEstimate.toLocaleString()}</span>
                      </div>
                      <div className="p-4 justify-between flex">
                        <span className="text-muted-foreground">VAT (7.5%)</span>
                        <span className="font-bold">₦{result.vatEstimate.toLocaleString()}</span>
                      </div>
                      <div className="p-4 justify-between flex bg-slate-50 font-bold">
                        <span>Total Payable to FGN</span>
                        <span className="text-primary">₦{(result.dutyEstimate + result.vatEstimate).toLocaleString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recommendations */}
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-bold flex items-center gap-2 px-1 text-slate-700">
                      <AlertCircle className="h-4 w-4 text-primary" /> Required Documents
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {result.requiredDocuments.map((doc, i) => (
                        <Badge key={i} variant="outline" className="bg-white">{doc}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-bold flex items-center gap-2 px-1 text-slate-700">
                      <ShieldCheck className="h-4 w-4 text-primary" /> Pro-Tips for this Consignment
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {result.recommendations.map((rec, i) => (
                        <div key={i} className="flex gap-3 text-sm p-4 rounded-xl bg-white border shadow-sm items-start">
                          <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                            <span className="text-[10px] font-bold text-primary">{i+1}</span>
                          </div>
                          <p className="text-slate-600">{rec}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
