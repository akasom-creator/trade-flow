'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { 
  Ship, 
  ShieldCheck, 
  Search, 
  ArrowRight, 
  Plus, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    activeProjects: 0,
    readinessScore: 0,
    completedTasks: 0,
    pendingDocuments: 0
  });
  const [recentProjects, setRecentProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const [statsRes, projectsRes] = await Promise.all([
          api.get('/users/stats'),
          api.get('/projects/recent')
        ]);
        setStats(statsRes.data);
        setRecentProjects(projectsRes.data);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchDashboardData();
  }, []);

  const quickActions = [
    { title: 'New Export Guide', desc: 'Requirements & Costs', href: '/export-simplifier', icon: Ship, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Readiness Check', desc: 'Assess your capability', href: '/readiness', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Service Providers', desc: 'Find verified agents', href: '/marketplace', icon: Search, color: 'text-amber-600', bg: 'bg-amber-50' },
    { title: 'New Export Project', desc: 'Track your shipment', href: '/projects/new', icon: Plus, color: 'text-primary', bg: 'bg-primary/10' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Hello, {user?.firstName} 👋</h1>
          <p className="text-muted-foreground">Welcome to your trade command center.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-lg bg-white border shadow-sm flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Active Tier:</span>
            <span className={cn(
              "text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider",
              user?.tier === 'PREMIUM' ? 'bg-amber-100 text-amber-700' : 
              user?.tier === 'BASIC' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
            )}>
              {user?.tier}
            </span>
          </div>
          {user?.tier !== 'PREMIUM' && (
            <Link href="/pricing">
              <Button size="sm" variant="outline" className="border-amber-200 text-amber-700 hover:bg-amber-50">
                Upgrade
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Projects', value: stats.activeProjects, icon: Ship, color: 'text-blue-600' },
          { label: 'Readiness Score', value: `${stats.readinessScore}%`, icon: ShieldCheck, color: 'text-emerald-600' },
          { label: 'Pending Docs', value: stats.pendingDocuments, icon: FileText, color: 'text-amber-600' },
          { label: 'Market Insights', value: 'Live', icon: TrendingUp, color: 'text-primary' },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                <stat.icon className={cn("h-5 w-5", stat.color)} />
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity & Quick Actions */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick Actions */}
          <section>
            <h2 className="text-xl font-display font-bold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {quickActions.map((action, i) => (
                <Link key={i} href={action.href}>
                  <Card className="hover:border-primary/50 transition-colors group cursor-pointer h-full">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className={cn("h-12 w-12 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110", action.bg)}>
                        <action.icon className={cn("h-6 w-6", action.color)} />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-sm group-hover:text-primary transition-colors">{action.title}</div>
                        <div className="text-xs text-muted-foreground">{action.desc}</div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-1" />
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          {/* Recent Export Projects */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-display font-bold">Recent Projects</h2>
              <Link href="/projects" className="text-sm text-primary hover:underline font-medium">View All</Link>
            </div>
            {recentProjects.length > 0 ? (
              <Card>
                <CardContent className="p-0">
                  <div className="divide-y">
                    {recentProjects.map((project: any, i) => (
                      <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
                            <Ship className="h-5 w-5 text-slate-600" />
                          </div>
                          <div>
                            <div className="font-bold text-sm">{project.product.name} to {project.destination.name}</div>
                            <div className="text-xs text-muted-foreground flex items-center gap-2">
                              {project.status} • Updated {new Date(project.updatedAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">Details</Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-dashed py-12">
                <CardContent className="flex flex-col items-center justify-center text-center">
                  <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                    <Ship className="h-8 w-8 text-slate-300" />
                  </div>
                  <h3 className="font-bold text-lg">No active projects</h3>
                  <p className="text-muted-foreground text-sm max-w-xs mb-6">Start your first export project journey with our step-by-step tracker.</p>
                  <Link href="/projects/new">
                    <Button variant="outline" size="sm">Create Project</Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </section>
        </div>

        {/* Sidebar Space (Market Insights / Readiness) */}
        <div className="space-y-8">
          <Card className="bg-primary text-white border-none overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
            <CardHeader>
              <CardTitle className="text-white text-lg">Readiness Status</CardTitle>
              <CardDescription className="text-primary-foreground/70">Based on your latest check</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center py-4">
                <div className="relative h-24 w-24">
                  <svg className="h-full w-full rotate-[-90deg]" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-white/10" strokeWidth="3"></circle>
                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-white" strokeWidth="3" strokeDasharray={`${stats.readinessScore}, 100`}></circle>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-xl font-bold">
                    {stats.readinessScore}%
                  </div>
                </div>
              </div>
              <p className="text-center text-sm mb-4">You are <span className="font-bold">moderately ready</span> for export operations.</p>
              <Link href="/readiness">
                <Button variant="secondary" className="w-full text-xs h-9">Improve Score</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Trust Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center">
                  <ShieldCheck className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">Verified</div>
                  <div className="text-xs text-muted-foreground">Level 1 Business KYC</div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Compliance</span>
                  <span className="font-medium">100%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reputation</span>
                  <span className="font-medium">N/A</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
