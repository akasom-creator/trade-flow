'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Ship, Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.post('/auth/login', data);
      await login(res.data.accessToken, res.data.refreshToken);
    } catch (err: any) {
      const detail = err.response?.data?.message || err.message || 'Unknown network error';
      setError(`Login failed: ${detail}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="h-10 w-10 rounded bg-primary flex items-center justify-center">
              <Ship className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-display font-bold text-primary">TradeFlow</span>
          </Link>
          <h1 className="text-3xl font-display font-bold">Welcome Back</h1>
          <p className="text-muted-foreground mt-2">Sign in to your trade dashboard</p>
        </div>

        <Card className="shadow-xl">
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {error && (
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    {error}
                  </div>
                  
                  {error.includes('admin login') && (
                    <motion.div 
                      initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm"
                    >
                      <p className="font-semibold mb-1">🔐 System Administration</p>
                      <p className="text-xs opacity-80 mb-3">You are attempting to access a restricted role. Primary administrators must use the designated secure gate.</p>
                      <Link 
                        href="/admin/login" 
                        className="inline-flex items-center text-xs font-bold text-amber-900 hover:underline"
                      >
                        Proceed to Secure Portal <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </motion.div>
                  )}
                </div>
              )}

              <Input
                label="Email Address"
                placeholder="you@company.com"
                type="email"
                {...register('email')}
                error={errors.email?.message}
                disabled={isLoading}
              />

              <Input
                label="Password"
                placeholder="••••••••"
                type="password"
                {...register('password')}
                error={errors.password?.message}
                disabled={isLoading}
              />

              <div className="flex items-center justify-end">
                <Link href="/forgot-password" className="text-sm font-medium text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>

              <Button 
                type="submit" 
                className="w-full" 
                isLoading={isLoading}
              >
                Sign In
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col border-t pt-6 gap-4">
            <div className="text-center text-sm">
              <span className="text-muted-foreground">Don't have an account? </span>
              <Link href="/register" className="font-semibold text-primary hover:underline">
                Create one for free
              </Link>
            </div>
          </CardFooter>
        </Card>
        
        <p className="mt-8 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} TradeFlow Nigeria. All rights reserved.
        </p>
      </div>
    </div>
  );
}
