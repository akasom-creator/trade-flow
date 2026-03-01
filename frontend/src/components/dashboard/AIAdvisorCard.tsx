'use client';

import React from 'react';
import { Sparkles, Brain, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface AIAdvisorCardProps {
  type: 'readiness' | 'market-intelligence' | 'general';
  insights?: {
    message: string;
    priority_action?: string;
  } | string;
  loading?: boolean;
}

export const AIAdvisorCard: React.FC<AIAdvisorCardProps> = ({ type, insights, loading }) => {
  const isString = typeof insights === 'string';
  const message = isString ? insights : insights?.message;
  const action = !isString ? insights?.priority_action : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden group bg-emerald-950/20 backdrop-blur-xl border border-emerald-500/30 rounded-2xl p-6 shadow-2xl shadow-emerald-500/10"
    >
      {/* Glow Effect */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl group-hover:bg-emerald-400/30 transition-all duration-700" />
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl" />

      <div className="flex items-start gap-4 relative z-10">
        <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400">
          {type === 'readiness' ? <Brain size={24} /> : <Sparkles size={24} />}
        </div>
        
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-white tracking-tight">
              {type === 'readiness' ? 'AI Coach Insights' : 'AI Market Intelligence'}
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-[10px] uppercase font-bold text-emerald-400 border border-emerald-500/20">
              Live Analysis
            </span>
          </div>

          {loading ? (
            <div className="space-y-2">
              <div className="h-4 w-full bg-emerald-500/10 rounded animate-pulse" />
              <div className="h-4 w-3/4 bg-emerald-500/10 rounded animate-pulse" />
            </div>
          ) : (
            <p className="text-emerald-50/80 leading-relaxed text-sm italic">
              "{message || "I'm currently analyzing your data to provide personalized trade advice. Please ensure all details are complete."}"
            </p>
          )}

          {action && !loading && (
            <div className="pt-2 animate-in slide-in-from-bottom-2 duration-700">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 group/link cursor-pointer hover:text-amber-300 transition-colors">
                <span className="px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-400/20">Action Items</span>
                {action}
                <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
