/**
 * JusticeAI — Authenticated Navigation Layout
 * Premium dark mode layout with aligned horizontal toolbar and profile settings.
 */
'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import Link from 'next/link';

export interface NavLayoutProps {
  children: React.ReactNode;
}

const NavLayout: React.FC<NavLayoutProps> = ({ children }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { user, logout } = useAuth();

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // Main navigation items, updated to include Legal Chat
  const navItems = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Legal Chat', href: '/chat' },
    { name: 'Documents', href: '/documents' },
    { name: 'Upload', href: '/upload' },
    { name: 'Lawyers', href: '/lawyers' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#050816] text-white">
      {/* Premium Dark Navbar */}
      <nav className="border-b border-white/[0.06] bg-[#050816]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Left Nav Elements */}
            <div className="flex items-center space-x-6">
              {/* Brand Logo */}
              <Link href="/" className="flex items-center gap-2 group mr-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M2 17L12 22L22 17M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-md font-bold font-display">
                  Justice<span className="gradient-text">AI</span>
                </span>
              </Link>

              {/* Navigation Links */}
              <div className="flex items-center space-x-1">
                {navItems.map(({ name, href }, key) => (
                  <Link
                    key={key}
                    href={href}
                    className="text-slate-300 hover:text-white hover:bg-white/[0.05] px-3.5 py-2 rounded-xl text-sm font-medium transition-all"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Profile Dropdown */}
            <div className="flex items-center">
              <div className="relative">
                <button
                  className="max-w-xs bg-[#0F172A]/50 hover:bg-[#0F172A]/80 border border-white/10 text-slate-300 hover:text-white px-4 py-2 rounded-xl flex items-center text-xs font-semibold focus:outline-none transition-all cursor-pointer"
                  id="user-menu"
                  aria-haspopup="true"
                  onClick={toggleDropdown}
                >
                  <span className="sr-only">Open user menu</span>
                  <span className="mr-1.5">{user?.username || user?.email?.split('@')[0] || 'User'}</span>
                  <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isDropdownOpen && (
                  <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-xl shadow-2xl py-1.5 bg-[#0F172A]/95 border border-white/10 backdrop-blur-xl z-50">
                    <div className="px-4 py-2 text-[10px] uppercase tracking-wider font-semibold text-slate-500 border-b border-white/5">
                      Role: {user?.role || 'user'}
                    </div>
                    <div className="px-4 py-1.5 text-[10px] text-slate-400 truncate">
                      {user?.email}
                    </div>
                    <button
                      onClick={logout}
                      className="w-full text-left block px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors border-t border-white/5 cursor-pointer font-medium"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 relative">
        {children}
      </main>
    </div>
  );
};

export default NavLayout;