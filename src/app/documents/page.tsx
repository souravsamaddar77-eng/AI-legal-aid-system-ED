/**
 * JusticeAI — Documents Page
 * Lists all user-uploaded documents with option to analyze, view details, or delete under NavLayout
 */
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import NavLayout from '@/components/nav-layout';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function DocumentsPage() {
  const { accessToken, isAuthenticated } = useAuth();
  const router = useRouter();
  const [documents, setDocuments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingDocId, setDeletingDocId] = useState<string | null>(null);

  // Check authentication
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  // Fetch documents
  useEffect(() => {
    const fetchDocuments = async () => {
      if (!accessToken) return;

      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_BASE_URL}/api/v1/documents/`, {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setDocuments(data);
        } else if (response.status === 401) {
          router.push('/login');
        } else {
          setError('Failed to load documents from the server.');
        }
      } catch (err) {
        console.error('Failed to fetch documents:', err);
        setError('Connection error: Failed to reach the backend database.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDocuments();
  }, [accessToken, router]);

  // Handle delete document
  const handleDelete = async (docId: string) => {
    setDeletingDocId(docId);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/documents/${docId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Delete failed: ${response.status}`);
      }

      // Remove from local state
      setDocuments(prev => prev.filter(doc => doc.id !== docId));
    } catch (err) {
      console.error('Failed to delete document:', err);
      setError('Failed to delete the document. Please try again.');
    } finally {
      setDeletingDocId(null);
    }
  };

  if (!isAuthenticated) {
    return null; // Redirect handled in useEffect
  }

  return (
    <NavLayout>
      <div className="min-h-screen relative overflow-hidden py-10 px-4 sm:px-6 lg:px-8 bg-transparent">
        {/* Background Gradients */}
        <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-15%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white font-display">My Documents</h1>
              <p className="text-slate-400 mt-1 text-sm">
                View, manage, and analyze your uploaded case files.
              </p>
            </div>
            <Link href="/upload" className="btn-premium btn-primary text-sm !py-2.5 !px-5 flex items-center gap-1.5 shadow-glow-sm">
              <span>📤</span> Upload Document
            </Link>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-red-500/10 border border-red-500/30 text-red-200 px-4 py-3 rounded-xl text-sm mb-8"
            >
              {error}
            </motion.div>
          )}

          {isLoading ? (
            <div className="text-center py-20">
              <svg className="animate-spin h-8 w-8 text-indigo-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <p className="text-slate-400 text-sm">Loading secure locker documents...</p>
            </div>
          ) : documents.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-12 border border-white/5 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">📁</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 font-display">No Documents Yet</h3>
              <p className="text-slate-400 text-sm mb-8 leading-relaxed max-w-sm mx-auto">
                You haven't uploaded any documents yet. Start by uploading a legal document for analysis.
              </p>
              <Link href="/upload" className="btn-premium btn-primary text-sm py-2.5 px-6">
                Upload First Document
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {documents.map((doc, index) => (
                  <motion.div
                    key={doc.id || index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                    className="glass-card border border-white/5 overflow-hidden hover:border-white/10 transition-colors"
                  >
                    <div className="p-6">
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                        <div className="flex-1">
                          <h3 className="font-bold text-white text-base sm:text-lg font-display">
                            {doc.original_filename || doc.filename}
                          </h3>
                          <p className="text-xs text-slate-400 mt-1">
                            Uploaded: {new Date(doc.created_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                            doc.is_processed
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                              : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                          }`}>
                            {doc.is_processed ? 'Analyzed' : 'Pending'}
                          </span>
                        </div>
                      </div>

                      {doc.ocr_text && (
                        <div className="mt-4 p-4 bg-[#0B0F19] border border-white/[0.06] rounded-xl">
                          <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">Extracted Text Preview</p>
                          <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap line-clamp-3">
                            {doc.ocr_text.substring(0, 300)}{doc.ocr_text.length > 300 ? '...' : ''}
                          </p>
                        </div>
                      )}

                      {/* Action buttons */}
                      <div className="mt-6 flex flex-col sm:flex-row gap-3 border-t border-white/5 pt-4">
                        <Link
                          href={`/upload?prefilledDocId=${doc.id}`}
                          className="flex-1 btn-premium btn-secondary text-center text-xs sm:text-sm !py-2 hover:bg-indigo-600/10 hover:border-indigo-500/30 transition-all font-semibold"
                        >
                          View Analysis Results
                        </Link>

                        {deletingDocId === doc.id ? (
                          <button
                            disabled
                            className="px-6 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-not-allowed opacity-60"
                          >
                            <svg className="animate-spin h-4 w-4 text-red-400" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Deleting...
                          </button>
                        ) : (
                          <button
                            onClick={() => handleDelete(doc.id)}
                            className="px-6 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 hover:border-red-500/30 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                          >
                            Delete File
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

        </div>
      </div>
    </NavLayout>
  );
}