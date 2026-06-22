'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const footerLinks = {
  Product: [
    { name: 'AI Assistant', href: '#features' },
    { name: 'Document Analysis', href: '#features' },
    { name: 'Lawyer Marketplace', href: '/lawyers' },
    { name: 'Pricing', href: '#' },
  ],
  Company: [
    { name: 'About Us', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Contact', href: '#' },
  ],
  Legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Disclaimer', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ],
  Support: [
    { name: 'Help Center', href: '#' },
    { name: 'Documentation', href: '#' },
    { name: 'Status', href: '#' },
    { name: 'Report a Bug', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-8 overflow-hidden">
      {/* Gradient divider */}
      <div className="gradient-divider mb-16" />

      <div className="section-container relative z-10">
        {/* Top section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-indigo to-accent-blue flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="1.5" fill="rgba(255,255,255,0.15)" />
                  <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="1.5" />
                  <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="1.5" />
                </svg>
              </div>
              <span className="text-xl font-display font-bold">
                <span className="text-white">Justice</span>
                <span className="gradient-text">AI</span>
              </span>
            </Link>
            <p className="text-sm text-slate-text leading-relaxed mb-6 max-w-sm">
              Justice Powered by Intelligence. Making legal assistance accessible,
              affordable, and instant for every citizen of India.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {['X', 'LinkedIn', 'GitHub'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-slate-muted hover:text-white hover:border-accent-indigo/30 hover:bg-accent-indigo/5 transition-all duration-300"
                  aria-label={social}
                >
                  <span className="text-xs font-semibold">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-sm font-semibold text-white mb-4">{category}</h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm text-slate-muted hover:text-slate-text transition-colors duration-200"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom section */}
        <div className="pt-8 border-t border-white/[0.06]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-muted">
              © {new Date().getFullYear()} JusticeAI. All rights reserved.
            </p>
            <p className="text-xs text-slate-muted">
              <span className="gradient-text font-medium">Justice Powered by Intelligence</span>
            </p>
            <p className="text-xs text-slate-muted">
              Built with ❤️ for Indian Citizens
            </p>
          </div>

          {/* Legal disclaimer */}
          <div className="mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <p className="text-[11px] text-slate-muted leading-relaxed text-center">
              <strong className="text-slate-text">Disclaimer:</strong> JusticeAI provides AI-generated legal information for educational purposes only.
              It does not constitute legal advice, and no attorney-client relationship is created. Always consult a qualified
              legal professional for specific legal matters. AI responses may contain inaccuracies and should be verified independently.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
