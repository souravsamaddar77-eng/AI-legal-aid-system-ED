'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Small Business Owner',
    location: 'Kolkata, WB',
    quote: 'JusticeAI helped me understand a complex property dispute in minutes. The document analysis was incredibly accurate and saved me thousands in legal consultation fees.',
    avatar: 'PS',
    gradient: 'from-indigo-500 to-blue-500',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Software Engineer',
    location: 'Bangalore, KA',
    quote: 'I contested a traffic challan using JusticeAI guidance. The AI identified that the speed camera calibration certificate had expired. Case dismissed!',
    avatar: 'RK',
    gradient: 'from-blue-500 to-teal-500',
  },
  {
    name: 'Anita Desai',
    role: 'Teacher',
    location: 'Mumbai, MH',
    quote: 'Filing a consumer complaint felt overwhelming until JusticeAI drafted the entire notice for me. The lawyer marketplace connected me with an excellent advocate.',
    avatar: 'AD',
    gradient: 'from-teal-500 to-emerald-500',
  },
  {
    name: 'Mohammad Ali',
    role: 'Freelance Designer',
    location: 'Delhi, DL',
    quote: 'The AI Legal Assistant understood my tenant rights issue perfectly. It cited exact sections from the Rent Control Act applicable to my situation. Absolutely brilliant.',
    avatar: 'MA',
    gradient: 'from-violet-500 to-indigo-500',
  },
  {
    name: 'Sunita Patel',
    role: 'Homemaker',
    location: 'Ahmedabad, GJ',
    quote: 'I was worried about my FIR. JusticeAI explained every legal term, my rights during interrogation, and connected me with a verified criminal lawyer within an hour.',
    avatar: 'SP',
    gradient: 'from-rose-500 to-pink-500',
  },
  {
    name: 'Vikram Singh',
    role: 'Retired Army Officer',
    location: 'Jaipur, RJ',
    quote: 'The platform analyzed my pension-related documents and identified discrepancies the government office had missed. Technology at its best for the common citizen.',
    avatar: 'VS',
    gradient: 'from-amber-500 to-orange-500',
  },
];

function TestimonialCard({
  testimonial,
}: {
  testimonial: typeof testimonials[0];
}) {
  return (
    <div className="glass-card p-6 w-[360px] shrink-0 mx-3 group hover:border-accent-indigo/20 transition-colors duration-300">
      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#F59E0B">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <p className="text-sm text-slate-text leading-relaxed mb-5">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white text-xs font-bold`}>
          {testimonial.avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{testimonial.name}</p>
          <p className="text-xs text-slate-muted">{testimonial.role} • {testimonial.location}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="testimonials" className="relative py-28 lg:py-36 overflow-hidden">
      <div className="section-container">
        <ScrollReveal className="text-center mb-14">
          <span className="text-sm font-semibold text-accent-teal tracking-wider uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-5">
            Trusted by <span className="gradient-text">Thousands</span>
          </h2>
          <p className="text-slate-text text-lg max-w-2xl mx-auto">
            Real stories from real people who found justice through AI-powered legal assistance.
          </p>
        </ScrollReveal>
      </div>

      {/* Marquee Row 1 */}
      <div
        ref={containerRef}
        className="relative group"
      >
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-primary-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-primary-bg to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex py-3"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            x: {
              duration: 40,
              repeat: Infinity,
              ease: 'linear',
            },
          }}
          style={{ width: 'max-content' }}
          whileHover={{ animationPlayState: 'paused' }}
        >
          {/* Duplicate for seamless loop */}
          {[...testimonials, ...testimonials].map((testimonial, i) => (
            <TestimonialCard key={i} testimonial={testimonial} />
          ))}
        </motion.div>
      </div>

      {/* Marquee Row 2 (reverse) */}
      <div className="relative group mt-6">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-primary-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-primary-bg to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex py-3"
          animate={{ x: ['-50%', '0%'] }}
          transition={{
            x: {
              duration: 45,
              repeat: Infinity,
              ease: 'linear',
            },
          }}
          style={{ width: 'max-content' }}
          whileHover={{ animationPlayState: 'paused' }}
        >
          {[...testimonials.slice(3), ...testimonials.slice(0, 3), ...testimonials.slice(3), ...testimonials.slice(0, 3)].map((testimonial, i) => (
            <TestimonialCard key={i} testimonial={testimonial} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
