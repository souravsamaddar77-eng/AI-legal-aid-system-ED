'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal';

const features = [
  {
    title: 'AI Legal Assistant',
    description: 'Get instant, accurate legal guidance powered by advanced AI trained on Indian legal frameworks and case law.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a4 4 0 0 1 4 4v2a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z" />
        <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
        <circle cx="12" cy="11" r="1" fill="currentColor" />
        <path d="M9 18l3-3 3 3" />
      </svg>
    ),
    gradient: 'from-indigo-500/20 to-blue-500/20',
    iconColor: 'text-indigo-400',
    borderHover: 'hover:border-indigo-500/30',
  },
  {
    title: 'Document Analysis',
    description: 'Upload legal documents for AI-powered OCR extraction, key-point identification, and rights explanation.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14,2 14,8 20,8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <line x1="10" y1="9" x2="8" y2="9" />
      </svg>
    ),
    gradient: 'from-blue-500/20 to-cyan-500/20',
    iconColor: 'text-blue-400',
    borderHover: 'hover:border-blue-500/30',
  },
  {
    title: 'FIR Analyzer',
    description: 'Analyze FIR documents to understand charges, relevant IPC sections, and your rights during police procedures.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    gradient: 'from-emerald-500/20 to-teal-500/20',
    iconColor: 'text-emerald-400',
    borderHover: 'hover:border-emerald-500/30',
  },
  {
    title: 'Traffic Challan Guidance',
    description: 'Understand your traffic violation, applicable fines, legal rights, and how to contest unfair challans.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
        <path d="M6 12h.01M18 12h.01" />
      </svg>
    ),
    gradient: 'from-amber-500/20 to-orange-500/20',
    iconColor: 'text-amber-400',
    borderHover: 'hover:border-amber-500/30',
  },
  {
    title: 'Consumer Complaint',
    description: 'File consumer complaints with AI-drafted notices, understand consumer protection laws, and track resolutions.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M12 7v2M12 13h.01" />
      </svg>
    ),
    gradient: 'from-rose-500/20 to-pink-500/20',
    iconColor: 'text-rose-400',
    borderHover: 'hover:border-rose-500/30',
  },
  {
    title: 'Lawyer Marketplace',
    description: 'Connect with verified advocates based on specialization, location, and ratings. Book consultations instantly.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    gradient: 'from-violet-500/20 to-purple-500/20',
    iconColor: 'text-violet-400',
    borderHover: 'hover:border-violet-500/30',
  },
];

function FeatureCard({
  title,
  description,
  icon,
  gradient,
  iconColor,
  borderHover,
}: typeof features[0]) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-150, 150], [8, -8]);
  const rotateY = useTransform(mouseX, [-150, 150], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="perspective-1000">
      <motion.div
        ref={cardRef}
        className={`glass-card p-7 h-full cursor-default group transition-colors duration-400 ${borderHover}`}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{
          y: -8,
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Icon container */}
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-5 ${iconColor} group-hover:shadow-glow-sm transition-shadow duration-400`}>
          {icon}
        </div>

        {/* Content */}
        <h3 className="text-lg font-display font-semibold text-white mb-3 group-hover:gradient-text transition-all duration-300">
          {title}
        </h3>
        <p className="text-sm text-slate-text leading-relaxed">
          {description}
        </p>

        {/* Hover shimmer overlay */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 shimmer" />
        </div>
      </motion.div>
    </div>
  );
}

export default function FeatureCards() {
  return (
    <section id="features" className="relative py-28 lg:py-36">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm font-semibold text-accent-teal tracking-wider uppercase mb-4 block">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-5">
            Powerful Legal <span className="gradient-text">AI Features</span>
          </h2>
          <p className="text-slate-text text-lg max-w-2xl mx-auto">
            Comprehensive AI-powered tools designed to make legal assistance
            accessible, affordable, and instant for every citizen.
          </p>
        </ScrollReveal>

        {/* Feature Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <FeatureCard {...feature} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
