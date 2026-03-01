'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Shield, Mail, Lock, AlertCircle, ArrowRight, Home } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent } from '@/components/ui/Card';

const adminSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password is required'),
});

type AdminFormValues = z.infer<typeof adminSchema>;

export default function AdminLoginPage() {
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<AdminFormValues>({
    resolver: zodResolver(adminSchema),
  });

  const onSubmit = async (data: AdminFormValues) => {
    setIsLoading(true);
    setError(null);
    try {
      console.log('Attempting Admin login:', data.email);
      const res = await api.post('/auth/admin/login', data);
      console.log('Admin login success.');
      await login(res.data.accessToken, res.data.refreshToken);
    } catch (err: any) {
      console.error('Admin login error:', err.response?.data || err.message);
      setError(err.response?.data?.message || 'Access Denied. Check your IP or credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <Shield className="h-8 w-8 text-amber-500" />
            <span className="text-2xl font-display font-bold text-white">TradeFlow Admin</span>
          </Link>
          <h1 className="text-2xl font-display font-bold text-white">Secure Access</h1>
          <p className="text-slate-400 mt-2">Restricted system administration portal</p>
        </div>

        <Card className="bg-slate-800 border-slate-700 shadow-2xl">
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 text-red-400 text-sm flex items-center gap-2 border border-red-500/20">
                  <AlertCircle className="h-4 w-4" />
                  {error}
                </div>
              )}

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Admin ID</label>
                  <Input
                    placeholder="admin@tradeflow.ng"
                    type="email"
                    {...register('email')}
                    error={errors.email?.message}
                    disabled={isLoading}
                    className="bg-slate-900 border-slate-700 text-white focus:ring-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Security Key</label>
                  <Input
                    placeholder="••••••••"
                    type="password"
                    {...register('password')}
                    error={errors.password?.message}
                    disabled={isLoading}
                    className="bg-slate-900 border-slate-700 text-white focus:ring-amber-500"
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-amber-600 hover:bg-amber-700 text-white border-none mt-4 h-12" 
                isLoading={isLoading}
              >
                Enter Perimeter
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
        
        <div className="mt-8 flex justify-center">
          <Link href="/" className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1 transition-colors">
            <Home className="h-3 w-3" />
            Back to Public Site
          </Link>
        </div>
      </div>
    </div>
  );
}
