/**
 * AI Legal Aid System — Landing Page
 * World-class, ultra-premium public landing page
 */

'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/landing/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import FeatureCards from '@/components/landing/FeatureCards';
import AIChatDemo from '@/components/landing/AIChatDemo';
import DocumentShowcase from '@/components/landing/DocumentShowcase';
import Timeline from '@/components/landing/Timeline';
import TrustSection from '@/components/landing/TrustSection';
import Testimonials from '@/components/landing/Testimonials';
import Footer from '@/components/landing/Footer';

// Dynamic imports for heavy client-side-only components
const ParticleNetwork = dynamic(
  () => import('@/components/landing/ParticleNetwork'),
  { ssr: false }
);

const CustomCursor = dynamic(
  () => import('@/components/landing/CustomCursor'),
  { ssr: false }
);

export default function LandingPage() {
  return (
    <main className="relative min-h-screen bg-primary-bg overflow-x-hidden">
      {/* Custom cursor — desktop only */}
      <CustomCursor />

      {/* Particle network background */}
      <ParticleNetwork />

      {/* Navigation */}
      <Navbar />

      {/* Hero */}
      <HeroSection />

      {/* Gradient divider */}
      <div className="gradient-divider" />

      {/* Features */}
      <FeatureCards />

      {/* AI Chat Demo */}
      <AIChatDemo />

      {/* Gradient divider */}
      <div className="gradient-divider" />

      {/* Document Analysis Showcase */}
      <DocumentShowcase />

      {/* Timeline */}
      <Timeline />

      {/* Gradient divider */}
      <div className="gradient-divider" />

      {/* Trust & Security */}
      <TrustSection />

      {/* Testimonials */}
      <Testimonials />

      {/* Footer */}
      <Footer />
    </main>
  );
}