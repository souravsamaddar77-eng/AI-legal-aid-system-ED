/**
 * JusticeAI — Dashboard Page
 * Shows user's documents, chat history, quick actions, and statistics under NavLayout
 */
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import NavLayout from '@/components/nav-layout';
import { motion } from 'framer-motion';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function DashboardPage() {
  const { user, accessToken, isAuthenticated } = useAuth();
  const router = useRouter();
  const [documents, setDocuments] = useState<any[]>([]);
  const [recentChats, setRecentChats] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check authentication
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  // Fetch user data
  useEffect(() => {
    const fetchData = async () => {
      if (!accessToken) return;

      setIsLoading(true);
      setError(null);
      try {
        // Fetch documents
        const docsResponse = await fetch(`${API_BASE_URL}/api/v1/documents/`, {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        });

        if (docsResponse.ok) {
          const docsData = await docsResponse.json();
          setDocuments(docsData);
        } else if (docsResponse.status === 401) {
          router.push('/login');
        } else {
          setError('Could not connect to the server to fetch documents.');
        }

        // Fetch recent chats (simulated/seeded dynamically)
        setRecentChats([]);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
        setError('Connection error: Failed to contact the backend server.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [accessToken, router]);

  if (!isAuthenticated) {
    return null; // Redirect handled in useEffect
  }

  return (
    <NavLayout>
      <div className="min-h-screen relative overflow-hidden py-8 px-4 sm:px-6 lg:px-8 bg-transparent">
        {/* Background Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Header Banner */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10 p-6 sm:p-8 glass-card border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
              Welcome back, <span className="gradient-text">{user?.username || 'Advocate'}</span>
            </h1>
            <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-xl">
              Access your personal AI legal assistant, upload cases, manage files, and consult Indian regulations effortlessly.
            </p>
          </motion.div>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-red-500/10 border border-red-500/30 text-red-200 px-4 py-3 rounded-xl text-sm mb-8"
            >
              {error}
            </motion.div>
          )}

          {/* Quick Actions Title */}
          <h2 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-4">Quick actions</h2>

          {/* Quick Actions Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            {/* Action 1 */}
            <motion.div variants={itemVariants} className="h-full">
              <Link href="/upload" className="block h-full glass-card glass-card-hover p-6 border border-white/5 relative group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-blue-500/20 border border-indigo-500/30 flex items-center justify-center mb-4 transition-all group-hover:scale-110">
                  <span className="text-2xl">📄</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 font-display">Analyze Document</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Upload FIRs, traffic challans, contracts, or complaints for Instant AI analysis and local jurisdiction mapping.
                </p>
              </Link>
            </motion.div>

            {/* Action 2 */}
            <motion.div variants={itemVariants} className="h-full">
              <Link href="/chat" className="block h-full glass-card glass-card-hover p-6 border border-white/5 relative group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 border border-blue-500/30 flex items-center justify-center mb-4 transition-all group-hover:scale-110">
                  <span className="text-2xl">💬</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 font-display">Legal Chat</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Engage with our AI Assistant to research Indian Penal Code sections, find defenses, or clarify rights in real time.
                </p>
              </Link>
            </motion.div>

            {/* Action 3 */}
            <motion.div variants={itemVariants} className="h-full">
              <Link href="/documents" className="block h-full glass-card glass-card-hover p-6 border border-white/5 relative group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-purple-500/30 flex items-center justify-center mb-4 transition-all group-hover:scale-110">
                  <span className="text-2xl">📁</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 font-display">My Documents</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  View your complete digital file locker, download legal drafts, or delete previously processed OCR records.
                </p>
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats Title */}
          <h2 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-4">System stats</h2>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            <div className="glass-card p-6 border border-white/5">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Documents Analyzed</p>
              <p className="text-4xl font-extrabold text-white font-display gradient-text">
                {isLoading ? '...' : documents.length}
              </p>
            </div>

            <div className="glass-card p-6 border border-white/5">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Active Conversations</p>
              <p className="text-4xl font-extrabold text-white font-display gradient-text">
                {isLoading ? '...' : recentChats.length}
              </p>
            </div>

            <div className="glass-card p-6 border border-white/5">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">AI Engine</p>
              <p className="text-xl font-bold text-emerald-400 font-display flex items-center gap-1.5 mt-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                Llama 3.1 Nemotron
              </p>
            </div>
          </div>

          {/* Recent Records Layout */}
          {!isLoading && documents.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mb-10"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white font-display">Recent Documents</h2>
                <Link href="/documents" className="text-sm font-semibold text-indigo-400 hover:text-indigo-300">
                  View All →
                </Link>
              </div>

              <div className="glass-card border border-white/5 divide-y divide-white/5 overflow-hidden">
                {documents.slice(0, 5).map((doc: any, index: number) => (
                  <div key={doc.id || index} className="p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-white/[0.02] transition-colors">
                    <div>
                      <h4 className="font-semibold text-white text-sm sm:text-base">{doc.original_filename || doc.filename}</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Uploaded: {new Date(doc.created_at).toLocaleDateString()} at {new Date(doc.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                        doc.is_processed 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                          : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                      }`}>
                        {doc.is_processed ? 'Analyzed' : 'Pending'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Empty State */}
          {!isLoading && documents.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="glass-card p-12 border border-white/5 text-center max-w-2xl mx-auto"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">⚖️</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 font-display">No Documents Yet</h3>
              <p className="text-slate-400 text-sm mb-8 leading-relaxed max-w-md mx-auto">
                You haven't uploaded any documents. Start by uploading an FIR, contract, or complaint for an instant legal breakdown.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/upload" className="btn-premium btn-primary text-sm py-2.5 px-6">
                  Upload Document
                </Link>
                <Link href="/chat" className="btn-premium btn-secondary text-sm py-2.5 px-6">
                  Start Consultation
                </Link>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </NavLayout>
  );
}