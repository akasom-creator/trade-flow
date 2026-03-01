'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function NewProjectRedirect() {
  const router = useRouter();

  useEffect(() => {
    // Every project starts with a trade guide
    router.replace('/export-simplifier');
  }, [router]);

  return (
    <div className="min-h-[400px] flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto mb-4" />
        <p className="text-muted-foreground font-medium">Initializing Export Guide Engine...</p>
        <p className="text-xs text-muted-foreground mt-2 italic">Redirecting to Export Simplifier</p>
      </div>
    </div>
  );
}
