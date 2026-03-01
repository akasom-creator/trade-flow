'use client';

import React from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { useAuth } from '@/context/AuthContext';
import { Loader2, Terminal, Wifi, ShieldAlert } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  // Basic security check - though AdminGuard should also handle this
  React.useEffect(() => {
    if (!loading && (!user || user.role !== 'ADMIN')) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="text-center">
          <Loader2 className="h-10 w-10 animate-spin text-emerald-500 mx-auto mb-4" />
          <p className="text-emerald-500/80 font-mono text-sm uppercase tracking-widest">Establishing Secure Uplink...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== 'ADMIN') {
    return null; // Redirecting
  }

  return (
    <div className="flex min-h-screen bg-slate-900 overflow-hidden">
      <AdminSidebar />
      
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header / Status Bar */}
        <header className="h-14 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-tighter">
              <span className="text-slate-500">System:</span>
              <span className="text-emerald-500 flex items-center gap-1">
                <Wifi className="h-3 w-3" /> Operational
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-tighter">
              <span className="text-slate-500">Node:</span>
              <span className="text-slate-300">NG-LGS-01</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400">
              <Terminal className="h-3 w-3 text-emerald-500" />
              CONSOLE_AUTH: {user.email}
            </div>
            <div className="h-8 w-8 rounded-full border border-emerald-500/30 flex items-center justify-center bg-emerald-500/5">
              <ShieldAlert className="h-4 w-4 text-emerald-500" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto bg-slate-900 p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #020617;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}</style>
    </div>
  );
}
