'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import api from '@/lib/api';
import { 
  ShieldCheck, 
  Upload, 
  User, 
  FileText, 
  Camera, 
  AlertCircle,
  Loader2,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface KYCFormProps {
  onSuccess?: () => void;
}

export default function KYCForm({ onSuccess }: KYCFormProps) {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    nin: '',
    idType: 'NATIONAL_ID',
    idNumber: '',
    passportNumber: '',
  });

  const [files, setFiles] = useState<{ [key: string]: File | null }>({
    idFront: null,
    idBack: null,
    passport: null,
    selfie: null,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, key: string) => {
    if (e.target.files && e.target.files[0]) {
      setFiles(prev => ({ ...prev, [key]: e.target.files![0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // In a real app, we'd upload files to S3/Storage first and get URLs
      // For this demo, we'll send the references.
      await api.post('/users/kyc-submit', {
        ...formData,
        documents: Object.keys(files).filter(k => files[k]).map(k => ({
          type: k,
          name: files[k]?.name
        }))
      });
      
      setStep(3);
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error('KYC Submission failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Progress Header */}
      <div className="flex items-center justify-between px-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-3">
            <div className={cn(
              "h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm transition-all",
              step === s ? "bg-primary text-white shadow-lg shadow-primary/20" : 
              step > s ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400"
            )}>
              {step > s ? <CheckCircle2 className="h-5 w-5" /> : s}
            </div>
            <div className={cn("hidden md:block text-[10px] uppercase tracking-widest font-bold", step === s ? "text-primary" : "text-slate-400")}>
              {s === 1 ? 'Information' : s === 2 ? 'Documents' : 'Verified'}
            </div>
            {s < 3 && <div className="hidden md:block w-12 h-px bg-slate-200" />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Identity Information</CardTitle>
                <CardDescription>Provide your government-issued identification details.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="nin">National Identification Number (NIN)</Label>
                  <Input 
                    id="nin" 
                    placeholder="Enter your 11-digit NIN" 
                    value={formData.nin}
                    onChange={(e) => setFormData({...formData, nin: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                     <Label>ID Card Type</Label>
                     <select 
                       className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                       value={formData.idType}
                       onChange={(e) => setFormData({...formData, idType: e.target.value})}
                     >
                       <option value="NATIONAL_ID">National ID Card</option>
                       <option value="VOTERS_CARD">Voter's Card</option>
                       <option value="DRIVERS_LICENSE">Driver's License</option>
                     </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="idNumber">ID Card Number</Label>
                    <Input 
                      id="idNumber" 
                      placeholder="Enter ID number" 
                      value={formData.idNumber}
                      onChange={(e) => setFormData({...formData, idNumber: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="passport">International Passport Number (Optional)</Label>
                  <Input 
                    id="passport" 
                    placeholder="Enter passport number" 
                    value={formData.passportNumber}
                    onChange={(e) => setFormData({...formData, passportNumber: e.target.value})}
                  />
                </div>

                <Button className="w-full" onClick={() => setStep(2)}>Continue to Documents</Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Document Upload</CardTitle>
                <CardDescription>Upload clear photos of your identification documents.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <Label>ID Card (Front)</Label>
                    <div 
                      className={cn(
                        "relative h-32 rounded-xl border-2 border-dashed flex flex-col items-center justify-center transition-all",
                        files.idFront ? "border-emerald-500 bg-emerald-50" : "border-slate-200 hover:border-primary hover:bg-slate-50"
                      )}
                    >
                      <input 
                        type="file" 
                        id="idFront" 
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={(e) => handleFileChange(e, 'idFront')}
                      />
                      {files.idFront ? (
                        <>
                          <CheckCircle2 className="h-6 w-6 text-emerald-500 mb-1" />
                          <span className="text-xs text-emerald-700 font-medium">{files.idFront.name}</span>
                        </>
                      ) : (
                        <>
                          <Upload className="h-6 w-6 text-slate-400 mb-1" />
                          <span className="text-xs text-slate-500">ID Front View</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label>ID Card (Back)</Label>
                    <div 
                      className={cn(
                        "relative h-32 rounded-xl border-2 border-dashed flex flex-col items-center justify-center transition-all",
                        files.idBack ? "border-emerald-500 bg-emerald-50" : "border-slate-200 hover:border-primary hover:bg-slate-50"
                      )}
                    >
                      <input 
                        type="file" 
                        id="idBack" 
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={(e) => handleFileChange(e, 'idBack')}
                      />
                      {files.idBack ? (
                        <>
                          <CheckCircle2 className="h-6 w-6 text-emerald-500 mb-1" />
                          <span className="text-xs text-emerald-700 font-medium">{files.idBack.name}</span>
                        </>
                      ) : (
                        <>
                          <Upload className="h-6 w-6 text-slate-400 mb-1" />
                          <span className="text-xs text-slate-500">ID Back View</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>Live Facial Verification (Selfie)</Label>
                  <div 
                    className={cn(
                      "relative h-48 rounded-xl border-2 border-dashed flex flex-col items-center justify-center transition-all",
                      files.selfie ? "border-emerald-500 bg-emerald-50" : "border-slate-200 hover:border-primary hover:bg-slate-50"
                    )}
                  >
                    <input 
                      type="file" 
                      id="selfie" 
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={(e) => handleFileChange(e, 'selfie')}
                    />
                    {files.selfie ? (
                      <>
                        <CheckCircle2 className="h-8 w-8 text-emerald-500 mb-2" />
                        <span className="text-sm text-emerald-700 font-bold">{files.selfie.name}</span>
                      </>
                    ) : (
                      <>
                        <Camera className="h-8 w-8 text-slate-400 mb-2" />
                        <span className="text-sm text-slate-500 font-medium">Capture or Upload Selfie</span>
                        <p className="text-[10px] text-slate-400 mt-1">Ensure your face is clearly visible</p>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>Back</Button>
                  <Button className="flex-2" onClick={handleSubmit} disabled={loading}>
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <ShieldCheck className="h-4 w-4 mr-2" />}
                    Submit for Verification
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="border-none shadow-sm text-center py-12">
              <CardContent className="space-y-6">
                <div className="h-20 w-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="h-10 w-10" />
                </div>
                <h2 className="text-3xl font-display font-bold">Verification Submitted</h2>
                <div className="max-w-md mx-auto space-y-4">
                  <p className="text-slate-500">
                    We've received your NIN and identification documents. Our verification system is now cross-referencing your data.
                  </p>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-left space-y-3">
                    <div className="flex items-center gap-3 text-xs font-bold text-slate-600 uppercase tracking-widest">
                       <Clock className="h-4 w-4 text-primary" /> Estimated Time: 2-24 Hours
                    </div>
                  </div>
                </div>
                <Button variant="outline" onClick={() => window.location.reload()}>Return to Dashboard</Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
