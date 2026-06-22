'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const steps = [
  {
    number: '01',
    title: 'Issue Reported',
    description: 'Describe your legal issue or upload a document for AI analysis.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
    ),
    color: 'from-red-500 to-rose-500',
    glowColor: 'rgba(239, 68, 68, 0.3)',
  },
  {
    number: '02',
    title: 'Document Analysis',
    description: 'AI performs OCR, extracts key details, and identifies relevant laws.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14,2 14,8 20,8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    color: 'from-amber-500 to-orange-500',
    glowColor: 'rgba(245, 158, 11, 0.3)',
  },
  {
    number: '03',
    title: 'Legal Guidance',
    description: 'Receive comprehensive legal guidance, rights, and applicable sections.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    color: 'from-accent-indigo to-accent-blue',
    glowColor: 'rgba(99, 102, 241, 0.3)',
  },
  {
    number: '04',
    title: 'Document Generation',
    description: 'AI drafts legal notices, complaints, and formal documents for your case.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    ),
    color: 'from-accent-blue to-accent-teal',
    glowColor: 'rgba(59, 130, 246, 0.3)',
  },
  {
    number: '05',
    title: 'Lawyer Consultation',
    description: 'Connect with verified advocates for expert legal representation.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    color: 'from-accent-teal to-emerald-500',
    glowColor: 'rgba(20, 184, 166, 0.3)',
  },
];

function TimelineStep({
  step,
  index,
  isLast,
}: {
  step: typeof steps[0];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className="relative flex items-start gap-6 lg:gap-8"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      {/* Line + Dot */}
      <div className="flex flex-col items-center">
        {/* Dot */}
        <motion.div
          className={`relative w-12 h-12 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shrink-0 z-10`}
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: index * 0.15 + 0.2, type: 'spring' }}
          style={{
            boxShadow: isInView ? `0 0 25px ${step.glowColor}` : 'none',
          }}
        >
          {step.icon}
        </motion.div>

        {/* Connecting line */}
        {!isLast && (
          <motion.div
            className="w-px h-full min-h-[60px] mt-2"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.5, delay: index * 0.15 + 0.4 }}
            style={{
              transformOrigin: 'top',
              background: `linear-gradient(to bottom, ${step.glowColor}, transparent)`,
            }}
          />
        )}
      </div>

      {/* Content */}
      <div className="pb-12 pt-1">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-mono text-slate-muted tracking-wider">{step.number}</span>
          <h3 className="text-lg font-display font-semibold text-white">{step.title}</h3>
        </div>
        <p className="text-sm text-slate-text leading-relaxed max-w-md">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-28 lg:py-36">
      <div className="section-container">
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm font-semibold text-accent-teal tracking-wider uppercase mb-4 block">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-5">
            Your Legal <span className="gradient-text">Resolution Journey</span>
          </h2>
          <p className="text-slate-text text-lg max-w-2xl mx-auto">
            From reporting an issue to consulting with a lawyer —
            our AI guides you through every step.
          </p>
        </ScrollReveal>

        <div className="max-w-2xl mx-auto">
          {steps.map((step, index) => (
            <TimelineStep
              key={step.number}
              step={step}
              index={index}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
