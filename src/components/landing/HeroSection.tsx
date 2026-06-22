'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';

const legalCards = [
  { title: 'FIR', subtitle: 'First Information Report', icon: '📋', rotation: -15, x: -320, y: -60 },
  { title: 'Traffic Challan', subtitle: 'Violation Notice', icon: '🚗', rotation: 12, x: 300, y: -80 },
  { title: 'Consumer Complaint', subtitle: 'Rights Protection', icon: '⚖️', rotation: -8, x: -280, y: 120 },
  { title: 'Property Agreement', subtitle: 'Legal Contract', icon: '🏠', rotation: 10, x: 320, y: 100 },
];

function FloatingCard({
  title,
  subtitle,
  icon,
  rotation,
  x,
  y,
  index,
}: {
  title: string;
  subtitle: string;
  icon: string;
  rotation: number;
  x: number;
  y: number;
  index: number;
}) {
  return (
    <motion.div
      className="absolute glass-card px-5 py-4 hidden lg:flex items-center gap-3 group hover:border-accent-indigo/40 transition-colors"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: `rotate(${rotation}deg)`,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -12, 0],
      }}
      transition={{
        opacity: { duration: 0.6, delay: 1 + index * 0.15 },
        scale: { duration: 0.6, delay: 1 + index * 0.15 },
        y: {
          duration: 4 + index * 0.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: index * 0.8,
        },
      }}
      whileHover={{
        scale: 1.08,
        rotate: 0,
        zIndex: 20,
        boxShadow: '0 20px 60px rgba(99, 102, 241, 0.2)',
      }}
    >
      <span className="text-2xl">{icon}</span>
      <div>
        <p className="text-white text-sm font-semibold">{title}</p>
        <p className="text-slate-text text-xs">{subtitle}</p>
      </div>
    </motion.div>
  );
}

function AIOrb() {
  const orbRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const orbX = useTransform(springX, [-500, 500], [-15, 15]);
  const orbY = useTransform(springY, [-500, 500], [-15, 15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (orbRef.current) {
        const rect = orbRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        mouseX.set(e.clientX - centerX);
        mouseY.set(e.clientY - centerY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={orbRef}
      className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] lg:w-[420px] lg:h-[420px] mx-auto"
      style={{ x: orbX, y: orbY }}
    >
      {/* Outer glow ring */}
      <div className="absolute inset-0 rounded-full animate-orb-rotate">
        <div className="absolute inset-0 rounded-full bg-gradient-conic from-accent-indigo via-accent-blue to-accent-teal opacity-20 blur-xl" />
      </div>

      {/* Middle ring */}
      <motion.div
        className="absolute inset-[15%] rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      >
        <div
          className="absolute inset-0 rounded-full border border-accent-indigo/20"
          style={{
            background: 'conic-gradient(from 0deg, transparent, rgba(99,102,241,0.15), transparent, rgba(59,130,246,0.15), transparent)',
          }}
        />
      </motion.div>

      {/* Core orb */}
      <motion.div
        className="absolute inset-[25%] rounded-full"
        animate={{
          scale: [1, 1.04, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at 35% 35%, rgba(129,140,248,0.4) 0%, rgba(99,102,241,0.3) 30%, rgba(59,130,246,0.2) 60%, rgba(20,184,166,0.1) 80%, transparent 100%)',
            boxShadow: '0 0 60px rgba(99, 102, 241, 0.3), 0 0 120px rgba(59, 130, 246, 0.15), inset 0 0 40px rgba(99, 102, 241, 0.2)',
          }}
        />
        {/* Inner shimmer */}
        <motion.div
          className="absolute inset-0 rounded-full overflow-hidden"
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: 'conic-gradient(from 180deg, transparent 0deg, rgba(255,255,255,0.05) 60deg, transparent 120deg, rgba(255,255,255,0.08) 240deg, transparent 300deg)',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Central AI icon */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-white/60">
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
              fill="currentColor"
              opacity="0.5"
            />
            <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.8" />
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          </svg>
        </motion.div>
      </div>

      {/* Orbiting dots */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-accent-indigo/60"
          style={{
            top: '50%',
            left: '50%',
            boxShadow: '0 0 8px rgba(99, 102, 241, 0.5)',
          }}
          animate={{
            x: Math.cos((i * Math.PI * 2) / 6) * 160,
            y: Math.sin((i * Math.PI * 2) / 6) * 160,
            scale: [0.8, 1.2, 0.8],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            x: { duration: 0 },
            y: { duration: 0 },
            scale: { duration: 2 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 },
            opacity: { duration: 2 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 },
          }}
        />
      ))}
    </motion.div>
  );
}

export default function HeroSection() {
  const { isAuthenticated } = useAuth();
  const words = ['AI', 'Legal', 'Assistance', 'for', 'Everyone'];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary-bg/80 z-[1]" />

      <div className="section-container relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-indigo/20 bg-accent-indigo/5 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-accent-teal animate-pulse" />
            <span className="text-sm text-slate-text font-medium">
              Justice Powered by Intelligence
            </span>
          </motion.div>

          {/* Animated Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight mb-6">
            {words.map((word, i) => (
              <motion.span
                key={i}
                className={`inline-block mr-[0.25em] ${
                  word === 'AI' ? 'gradient-text' : 'text-white'
                }`}
                initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.6,
                  delay: 0.4 + i * 0.1,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg sm:text-xl text-slate-text max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            Upload documents, understand your rights, receive legal guidance,
            and connect with advocates — instantly.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <Link
              href={isAuthenticated ? "/dashboard" : "/login"}
              className="btn-premium btn-primary text-base group"
            >
              Start Free Consultation
              <motion.span
                className="inline-block ml-2"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </Link>
            <Link
              href="/demo"
              className="btn-premium btn-secondary text-base group cursor-pointer"
            >
              <span className="mr-2 text-accent-teal group-hover:animate-pulse">▶</span>
              Try Interactive Demo
            </Link>
          </motion.div>

          {/* AI Orb + Floating Cards */}
          <div className="relative">
            <AIOrb />
            {legalCards.map((card, index) => (
              <FloatingCard key={card.title} {...card} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
