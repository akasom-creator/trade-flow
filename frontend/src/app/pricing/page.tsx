'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Check, Ship, Zap, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: '0',
      description: 'Perfect for exploring the local market.',
      features: [
        '5 Export Guides / month',
        'Basic Readiness Check',
        'Marketplace Access',
        'Community Support'
      ],
      cta: 'Current Plan',
      tier: 'FREE'
    },
    {
      name: 'Basic',
      price: '15,000',
      description: 'Ideal for serious local businesses.',
      features: [
        'Unlimited Export Guides',
        'Advanced Readiness Index',
        'Verified Badge',
        'Email Support',
        'Import Predictor'
      ],
      cta: 'Upgrade to Basic',
      highlight: true,
      tier: 'BASIC'
    },
    {
      name: 'Premium',
      price: '45,000',
      description: 'For global trade giants.',
      features: [
        'Everything in Basic',
        'Escrow Service Discount',
        'Priority Verification',
        'Dedicated Account Manager',
        'Project Tracker (Full)',
        'Market Insights'
      ],
      cta: 'Upgrade to Premium',
      tier: 'PREMIUM'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-display font-bold mb-4">Transparent Pricing</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">Choose the tier that fits your business goals. All plans include access to Nigeria's largest trade database.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <Card key={i} className={cn(
              "relative flex flex-col transition-all hover:scale-105",
              plan.highlight ? "border-primary shadow-2xl ring-2 ring-primary/20" : "border-slate-200 shadow-sm"
            )}>
              {plan.highlight && (
                <div className="absolute top-0 right-0 -tr-1 -mt-4 mr-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">₦{plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="space-y-3">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm">
                      <Check className="h-5 w-5 text-emerald-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full" 
                  variant={plan.highlight ? 'primary' : 'outline'}
                >
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
