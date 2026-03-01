'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { 
  Ship, 
  ArrowRight, 
  ShieldCheck, 
  TrendingUp, 
  Globe2, 
  CheckCircle2,
  Zap,
  BarChart3,
  Users
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-20 md:pt-32 md:pb-32 bg-white">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-emerald-50 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-96 w-96 rounded-full bg-amber-50 blur-3xl" />
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold mb-6">
                <Zap className="h-4 w-4" />
                Nigeria's Premier Trade Assistant
              </span>
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
                Turbocharge Your <span className="text-primary">Export Business</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                The all-in-one digital platform to navigate Nigeria's complex trade landscape. 
                Guides, readiness assessment, and a verified network of providers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register">
                  <Button size="lg" className="w-full text-lg h-14">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/export-simplifier">
                  <Button size="lg" variant="outline" className="w-full text-lg h-14">
                    Explore Export Guides
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-emerald-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-1">$1.2B+</div>
              <div className="text-emerald-200 text-sm">Trade Volume Assisted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-1">2.4k+</div>
              <div className="text-emerald-200 text-sm">Verified Exporters</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-1">150+</div>
              <div className="text-emerald-200 text-sm">Shipping Ports Covered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-1">12s</div>
              <div className="text-emerald-200 text-sm">Avg. Guide Generation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Core Ecosystem</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Everything you need to ship from Nigeria to the world.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Export Simplifier',
                desc: 'Generate end-to-end guides for any product. Costs, documents, and agencies revealed instantly.',
                icon: Ship,
                color: 'bg-blue-500'
              },
              {
                title: 'Readiness Assessment',
                desc: 'AI-powered evaluation of your export capability. Get a personalized roadmap to success.',
                icon: ShieldCheck,
                color: 'bg-emerald-500'
              },
              {
                title: 'Verified Marketplace',
                desc: 'Connect with clearing agents, logistics providers, and warehouses vetted by our team.',
                icon: Users,
                color: 'bg-amber-500'
              }
            ].map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Card className="h-full border-none shadow-premium hover:shadow-2xl">
                  <div className="p-8">
                    <div className={cn('h-14 w-14 rounded-2xl flex items-center justify-center mb-6 text-white', f.color)}>
                      <f.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-3">{f.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white border-t">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl font-display" />
            <div className="p-12 text-center md:text-left md:flex items-center justify-between">
              <div className="max-w-xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to expand your borders?</h2>
                <p className="text-primary-foreground/80 text-lg">Join thousands of Nigerian businesses scaling with TradeFlow.</p>
              </div>
              <div className="mt-8 md:mt-0">
                <Link href="/register">
                  <Button size="lg" variant="secondary" className="text-lg px-10 h-14">
                    Create Free Account
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t bg-white font-sans">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Ship className="h-6 w-6 text-primary" />
              <span className="text-xl font-display font-bold">TradeFlow</span>
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
              <Link href="#" className="hover:text-primary transition-colors">Contact</Link>
              <Link href="/admin/login" className="hover:text-primary transition-colors">Admin Portal</Link>
            </div>
            <div className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} TradeFlow Nigeria.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
