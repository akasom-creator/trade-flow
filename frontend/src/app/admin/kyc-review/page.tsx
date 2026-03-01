'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import api from '@/lib/api';
import { 
  ShieldCheck, 
  XCircle, 
  CheckCircle2, 
  User, 
  FileText, 
  Clock, 
  Search,
  ExternalLink,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function KYCReviewPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReq, setSelectedReq] = useState<any>(null);

  useEffect(() => {
    fetchPending();
  }, []);

  const fetchPending = async () => {
    try {
      const res = await api.get('/admin/kyc/pending');
      setRequests(res.data);
    } catch (err) {
      console.error('Failed to fetch KYC requests:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (id: string, status: 'VERIFIED' | 'REJECTED') => {
    try {
      await api.post(`/admin/kyc/verify/${id}`, { 
        status, 
        tier: 'BASIC' // Default to Basic on verification
      });
      fetchPending();
      setSelectedReq(null);
    } catch (err) {
      console.error('Verification failed:', err);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">Identity Audit Terminal</h1>
          <p className="text-slate-500">Security-conscious review of entity credentials.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-[10px] uppercase tracking-widest font-bold text-slate-400">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          {requests.length} Pending Requests
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Request List */}
        <Card className="lg:col-span-5 bg-slate-950 border-slate-800 shadow-xl overflow-hidden">
          <CardHeader className="border-b border-slate-900">
            <CardTitle className="text-base text-white">Pending Queue</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="p-20 text-center"><Clock className="h-8 w-8 animate-spin mx-auto text-slate-700" /></div>
            ) : requests.length === 0 ? (
              <div className="p-20 text-center space-y-3">
                <CheckCircle2 className="h-10 w-10 mx-auto text-emerald-500/50" />
                <p className="text-slate-500 text-sm">All identity requests clear.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-900">
                {requests.map((req) => (
                  <div 
                    key={req.id} 
                    className={cn(
                      "p-4 flex items-center justify-between cursor-pointer transition-all hover:bg-slate-900",
                      selectedReq?.id === req.id ? "bg-emerald-500/5 border-l-2 border-emerald-500" : ""
                    )}
                    onClick={() => setSelectedReq(req)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-500 font-bold">
                        {req.firstName[0]}{req.lastName[0]}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-200">{req.firstName} {req.lastName}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{req.nin || 'NO NIN PROVIDE'}</div>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-700" />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Detailed Review */}
        <Card className="lg:col-span-7 bg-slate-950 border-slate-800 shadow-xl min-h-[600px] flex flex-col">
          {selectedReq ? (
            <>
              <CardHeader className="border-b border-slate-900 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-white">{selectedReq.firstName} {selectedReq.lastName}</CardTitle>
                  <CardDescription className="font-mono text-[10px] text-emerald-500/70">REF: {selectedReq.id}</CardDescription>
                </div>
                <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20">AWAITING REVIEW</Badge>
              </CardHeader>
              <CardContent className="p-6 space-y-8 flex-1">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-6 text-slate-300">
                    <div className="space-y-1">
                      <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Government Records</div>
                      <div className="text-sm font-bold flex items-center gap-2">
                         <span className="text-slate-500 font-mono">NIN:</span> {selectedReq.nin}
                      </div>
                    </div>
                    {selectedReq.kycDocuments && (() => {
                      const docs = JSON.parse(selectedReq.kycDocuments);
                      return (
                        <>
                          <div className="space-y-1">
                            <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500">ID Credentials</div>
                            <div className="text-sm font-bold">{docs.idType.replace('_', ' ')}: {docs.idNumber}</div>
                          </div>
                          {docs.passportNumber && (
                             <div className="space-y-1">
                               <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Passport</div>
                               <div className="text-sm font-bold">{docs.passportNumber}</div>
                             </div>
                          )}
                        </>
                      );
                    })()}
                  </div>

                  <div className="space-y-4">
                     <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Submitted Assets</div>
                     <div className="grid grid-cols-2 gap-2">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="aspect-square bg-slate-900 border border-slate-800 rounded-lg flex flex-col items-center justify-center group cursor-zoom-in hover:border-emerald-500/30 transition-all">
                             <FileText className="h-6 w-6 text-slate-600 group-hover:text-emerald-500" />
                             <span className="text-[8px] text-slate-700 mt-2 font-mono">FILE_{i}.JPG</span>
                          </div>
                        ))}
                     </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 text-amber-200/70 text-xs flex gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-500 shrink-0" />
                  <p>Cross-check NIN against government database. Ensure the facial capture matches the ID card photo before authorization.</p>
                </div>
              </CardContent>
              <div className="p-6 border-t border-slate-900 bg-slate-950/50 flex gap-3">
                <Button variant="outline" className="flex-1 border-red-900/50 text-red-500 hover:bg-red-950" onClick={() => handleVerify(selectedReq.id, 'REJECTED')}>
                  <XCircle className="h-4 w-4 mr-2" /> Reject Submission
                </Button>
                <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => handleVerify(selectedReq.id, 'VERIFIED')}>
                  <ShieldCheck className="h-4 w-4 mr-2" /> Authorize Entity
                </Button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-20 text-center opacity-30">
              <ShieldCheck className="h-20 w-20 mb-4 text-slate-700" />
              <h2 className="text-2xl font-display font-bold text-slate-500">Select an entity to audit</h2>
              <p className="max-w-xs text-slate-600">Pending identity verifications will appear in the queue for security authorization.</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
