/**
 * JusticeAI — Lawyers Directory Page
 * Beautiful placeholder for Phase 2 feature under NavLayout
 */
'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import NavLayout from '@/components/nav-layout';
import { motion } from 'framer-motion';

export default function LawyersPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  // Check authentication
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <NavLayout>
      <div className="min-h-screen relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center bg-transparent">
        {/* Background Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-indigo-600/10 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-blue-600/10 rounded-full blur-[110px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl w-full text-center relative z-10 glass-card p-8 sm:p-12 border border-white/10"
        >
          {/* Glowing legal badge */}
          <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-blue-500/20 border border-indigo-500/30 shadow-inner mb-6 animate-float">
            <span className="text-4xl">⚖️</span>
            <div className="absolute inset-0 rounded-2xl bg-indigo-500/10 blur-xl pointer-events-none" />
          </div>

          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20 mb-4 inline-block">
            Phase 2 Feature
          </span>

          <h1 className="text-3xl font-bold tracking-tight text-white mb-4 font-display">
            Lawyer Directory
          </h1>
          
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-sm mx-auto">
            Soon you'll be able to consult qualified, vetted advocates in your region, filter by practice specialty, and arrange secure consultations.
          </p>

          <p className="text-xs text-slate-500 italic max-w-xs mx-auto">
            Integration with Bar Association registries and secure video-call consults scheduled for next release.
          </p>
        </motion.div>
      </div>
    </NavLayout>
  );
}