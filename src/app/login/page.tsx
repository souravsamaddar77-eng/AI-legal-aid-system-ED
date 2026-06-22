/**
 * JusticeAI — Premium Login Page
 * Calibrated with deep dark mode theme, glassmorphism, and auto-fill helper buttons.
 */
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { jwtDecode } from 'jwt-decode';
import { motion } from 'framer-motion';
import Link from 'next/link';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if already logged in
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken) {
      try {
        const decoded: any = jwtDecode(accessToken);
        if (decoded.exp * 1000 > Date.now()) {
          router.push('/chat');
          return;
        }
      } catch (e) {
        // Invalid token, continue to show login
      }
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: email, // Using email as username
          password
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Login failed');
      }

      const data = await response.json();
      login(data.access_token, data.refresh_token);
      router.push('/chat');
    } catch (err: any) {
      setError(err.message || 'An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to automatically pre-fill login credentials
  const autofillCredentials = (role: 'user' | 'admin') => {
    setError(null);
    if (role === 'user') {
      setEmail('test@example.com');
      setPassword('testpassword123');
    } else {
      setEmail('admin@example.com');
      setPassword('adminpassword123');
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-[#050816] overflow-hidden px-4">
      {/* Background Decorative Glowing Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[10%] left-[40%] w-[30%] h-[30%] bg-emerald-600/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Glassmorphic Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md glass-card p-8 md:p-10 space-y-6 shadow-2xl relative z-10 border border-white/10"
      >
        {/* Header Section */}
        <div className="text-center space-y-2">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-blue-500/20 border border-indigo-500/30 shadow-inner mb-2"
          >
            <svg
              className="w-8 h-8 text-indigo-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
              />
            </svg>
          </motion.div>

          <h2 className="text-3xl font-bold tracking-tight text-white font-display">
            Justice<span className="gradient-text font-extrabold">AI</span>
          </h2>
          <p className="text-sm text-slate-400">
            Secure Legal Portal • Access AI Assistance
          </p>
        </div>

        {/* Display Error Message if any */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/10 border border-red-500/30 text-red-200 px-4 py-3 rounded-xl text-sm"
          >
            {error}
          </motion.div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="name@example.com"
              className="w-full px-4 py-3 bg-[#0F172A]/50 border border-white/10 rounded-xl focus:ring-1 focus:ring-indigo-500/30 focus:border-indigo-500 text-white placeholder-slate-500 transition-all duration-300 outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Password
              </label>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-[#0F172A]/50 border border-white/10 rounded-xl focus:ring-1 focus:ring-indigo-500/30 focus:border-indigo-500 text-white placeholder-slate-500 transition-all duration-300 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn-premium btn-primary py-3.5 flex items-center justify-center text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          >
            {isLoading ? (
              <span className="flex items-center space-x-2">
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Entering Portal...</span>
              </span>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Demo Quick-Autofill Section */}
        <div className="border-t border-white/10 pt-6 mt-6 space-y-3">
          <div className="text-center">
            <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2.5 py-1 rounded-full">
              Demo Portals Active
            </span>
          </div>
          <p className="text-center text-xs text-slate-400">
            Click a role to auto-fill test credentials:
          </p>
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={() => autofillCredentials('user')}
              className="flex-1 py-2.5 px-3 bg-slate-900/60 hover:bg-indigo-600/10 border border-white/5 hover:border-indigo-500/20 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition-all duration-200 text-center"
            >
              Standard User
            </button>
            <button
              type="button"
              onClick={() => autofillCredentials('admin')}
              className="flex-1 py-2.5 px-3 bg-slate-900/60 hover:bg-emerald-600/10 border border-white/5 hover:border-emerald-500/20 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition-all duration-200 text-center"
            >
              System Admin
            </button>
          </div>
        </div>

        <div className="text-center text-xs text-slate-500">
          <p>Don't have an account? Contact system administrator to register.</p>
        </div>
      </motion.div>
    </div>
  );
}