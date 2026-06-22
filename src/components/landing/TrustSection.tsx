'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal';

const trustItems = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Privacy First',
    description: 'Your data never leaves our encrypted servers. Zero data sharing with third parties.',
    stat: '100%',
    statLabel: 'Data Privacy',
    gradient: 'from-emerald-500/20 to-teal-500/20',
    iconColor: 'text-emerald-400',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        <circle cx="12" cy="16" r="1" />
      </svg>
    ),
    title: 'Secure Encryption',
    description: 'Military-grade AES-256 encryption protects every document and conversation.',
    stat: '256-bit',
    statLabel: 'Encryption',
    gradient: 'from-blue-500/20 to-indigo-500/20',
    iconColor: 'text-blue-400',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
        <path d="M8 12h8" />
      </svg>
    ),
    title: 'AI Transparency',
    description: 'Full visibility into AI reasoning. Every recommendation cites relevant legal sections.',
    stat: '100%',
    statLabel: 'Explainable',
    gradient: 'from-indigo-500/20 to-violet-500/20',
    iconColor: 'text-indigo-400',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="8.5" cy="7" r="4" />
        <path d="M20 8v6M23 11h-6" />
      </svg>
    ),
    title: 'Advocate Verification',
    description: 'Every lawyer on our platform is Bar Council verified with validated credentials.',
    stat: '500+',
    statLabel: 'Verified Lawyers',
    gradient: 'from-amber-500/20 to-orange-500/20',
    iconColor: 'text-amber-400',
  },
];

const stats = [
  { value: 10000, label: 'Cases Analyzed', suffix: '+' },
  { value: 98, label: 'Accuracy Rate', suffix: '%' },
  { value: 500, label: 'Verified Lawyers', suffix: '+' },
  { value: 50000, label: 'Users Served', suffix: '+' },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    let current = 0;

    const interval = setInterval(() => {
      current++;
      const progress = current / steps;
      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easedProgress * target));

      if (current >= steps) {
        setCount(target);
        clearInterval(interval);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function TrustSection() {
  return (
    <section id="trust" className="relative py-28 lg:py-36">
      {/* Stats bar */}
      <div className="section-container mb-20">
        <ScrollReveal>
          <div className="glass-card p-8 lg:p-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl lg:text-4xl font-display font-bold gradient-text mb-1">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-sm text-slate-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>

      <div className="section-container">
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm font-semibold text-accent-teal tracking-wider uppercase mb-4 block">
            Built on Trust
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-5">
            Security <span className="gradient-text">You Can Trust</span>
          </h2>
          <p className="text-slate-text text-lg max-w-2xl mx-auto">
            Enterprise-grade security and transparent AI ensure your
            legal matters remain confidential and well-handled.
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {trustItems.map((item) => (
            <StaggerItem key={item.title}>
              <div className="glass-card glass-card-hover p-7 h-full group">
                <div className="flex items-start gap-5">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center ${item.iconColor} shrink-0 group-hover:shadow-glow-sm transition-shadow`}>
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-display font-semibold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-text leading-relaxed mb-4">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-display font-bold gradient-text">
                        {item.stat}
                      </span>
                      <span className="text-xs text-slate-muted">{item.statLabel}</span>
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
