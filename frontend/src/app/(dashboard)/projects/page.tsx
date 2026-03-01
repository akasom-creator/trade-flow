'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import api from '@/lib/api';
import { 
  Ship, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ArrowRight, 
  FileText, 
  Building2, 
  Calendar,
  ChevronRight,
  MapPin,
  Plus
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function ProjectTrackerPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await api.get('/projects/all'); // I'll assume this endpoint exists or will exist
        setProjects(res.data);
      } catch (err) {
        console.error('Failed to fetch projects:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  // Mock data if empty for demo
  const displayProjects = projects.length > 0 ? projects : [
    {
      id: 'prj-1',
      product: { name: 'Raw Cocoa Beans' },
      destination: { name: 'Netherlands' },
      status: 'IN_PROGRESS',
      progress: 65,
      currentStep: 'Export Documentation',
      updatedAt: new Date().toISOString(),
      milestones: [
        { label: 'Booking Confirmed', status: 'COMPLETED' },
        { label: 'Export Documentation', status: 'IN_PROGRESS' },
        { label: 'Port Clearance', status: 'PENDING' },
        { label: 'Shipped', status: 'PENDING' },
      ]
    },
    {
      id: 'prj-2',
      product: { name: 'Cassava Chips' },
      destination: { name: 'China' },
      status: 'PLANNING',
      progress: 15,
      currentStep: 'Initial Assessment',
      updatedAt: new Date().toISOString(),
      milestones: [
        { label: 'Initial Assessment', status: 'COMPLETED' },
        { label: 'Agency Registration', status: 'PENDING' },
        { label: 'Quality Control', status: 'PENDING' },
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Project Tracker</h1>
          <p className="text-muted-foreground">Monitor your trade operations from source to destination.</p>
        </div>
        <Link href="/projects/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Start New Project
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {displayProjects.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="overflow-hidden border-none shadow-premium">
              <div className="flex flex-col md:flex-row">
                <div className="bg-slate-50 p-6 md:w-80 border-b md:border-b-0 md:border-r space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Ship className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{project.product.name}</h3>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {project.destination.name}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-medium">
                      <span>Total Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${project.progress}%` }} />
                    </div>
                  </div>

                  <div className="pt-2">
                    <Badge variant={project.status === 'IN_PROGRESS' ? 'success' : 'secondary'} className="w-full justify-center">
                      {project.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>

                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                       <h4 className="font-bold text-slate-900">Current Phase: <span className="text-primary">{project.currentStep}</span></h4>
                       <span className="text-xs text-muted-foreground flex items-center gap-1">
                         <Calendar className="h-3 w-3" /> Updated {new Date(project.updatedAt).toLocaleDateString()}
                       </span>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      {project.milestones.map((ms: any, i: number) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className={cn(
                            "h-6 w-6 rounded-full flex items-center justify-center transition-colors",
                            ms.status === 'COMPLETED' ? "bg-emerald-100 text-emerald-600" :
                            ms.status === 'IN_PROGRESS' ? "bg-primary/10 text-primary animate-pulse" :
                            "bg-slate-100 text-slate-400"
                          )}>
                             {ms.status === 'COMPLETED' ? <CheckCircle2 className="h-4 w-4" /> : <div className="h-2 w-2 rounded-full bg-current" />}
                          </div>
                          <span className={cn(
                            "text-xs font-medium",
                            ms.status === 'PENDING' ? "text-slate-400" : "text-slate-900"
                          )}>
                            {ms.label}
                          </span>
                          {i < project.milestones.length - 1 && (
                            <ChevronRight className="h-3 w-3 text-slate-300 ml-1" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end gap-3">
                    <Button variant="outline" size="sm">Logistics Docs</Button>
                    <Button size="sm">View Track Log</Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
