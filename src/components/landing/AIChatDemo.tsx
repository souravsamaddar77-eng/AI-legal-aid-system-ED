'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const aiResponse = `Based on your traffic challan, here's what you need to know:

**Applicable Section:** Motor Vehicles Act, Section 183 — Driving at excessive speed.

**Fine Amount:** ₹1,000 for first offence, ₹2,000 for subsequent offences.

**Your Rights:**
• You can contest the challan within 30 days
• Request photographic evidence of the violation
• File an appeal at the Traffic Tribunal
• The officer must identify themselves and show credentials

**Recommended Actions:**
1. Verify the challan details — date, time, location
2. Check if speed-measuring equipment was calibrated
3. Gather any witnesses or dashcam footage
4. File online dispute if you believe it's unfair

Would you like me to draft a formal dispute letter?`;

const userMessage = "I received a traffic challan for speeding. What are my rights?";

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full bg-accent-indigo/60"
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
}

export default function AIChatDemo() {
  const [phase, setPhase] = useState<'idle' | 'user' | 'thinking' | 'typing' | 'done'>('idle');
  const [displayedResponse, setDisplayedResponse] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isInView) return;

    // Start the demo sequence
    const timer1 = setTimeout(() => setPhase('user'), 600);
    const timer2 = setTimeout(() => setPhase('thinking'), 2000);
    const timer3 = setTimeout(() => setPhase('typing'), 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [isInView]);

  useEffect(() => {
    if (phase !== 'typing') return;

    let index = 0;
    const interval = setInterval(() => {
      if (index < aiResponse.length) {
        setDisplayedResponse(aiResponse.slice(0, index + 1));
        index++;
      } else {
        setPhase('done');
        clearInterval(interval);
      }
    }, 12);

    return () => clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [displayedResponse, phase]);

  // Simple markdown to JSX
  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => {
      // Bold
      const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');

      if (line.startsWith('•')) {
        return (
          <div key={i} className="flex items-start gap-2 ml-2 my-0.5">
            <span className="text-accent-teal mt-1 text-xs">●</span>
            <span dangerouslySetInnerHTML={{ __html: formatted.slice(1).trim() }} />
          </div>
        );
      }

      if (/^\d+\./.test(line)) {
        return (
          <div key={i} className="flex items-start gap-2 ml-2 my-0.5">
            <span className="text-accent-blue font-semibold text-sm">{line.match(/^\d+/)?.[0]}.</span>
            <span dangerouslySetInnerHTML={{ __html: formatted.replace(/^\d+\.\s*/, '') }} />
          </div>
        );
      }

      return (
        <p key={i} className={line === '' ? 'h-3' : 'my-0.5'}>
          <span dangerouslySetInnerHTML={{ __html: formatted }} />
        </p>
      );
    });
  };

  return (
    <section className="relative py-28 lg:py-36">
      <div className="section-container">
        <ScrollReveal className="text-center mb-14">
          <span className="text-sm font-semibold text-accent-teal tracking-wider uppercase mb-4 block">
            Live Demo
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-5">
            See the <span className="gradient-text">AI in Action</span>
          </h2>
          <p className="text-slate-text text-lg max-w-2xl mx-auto">
            Watch how our AI analyzes your legal situation and provides
            instant, actionable guidance.
          </p>
        </ScrollReveal>

        <div ref={ref} className="max-w-3xl mx-auto">
          <ScrollReveal delay={0.2}>
            {/* Chat Window */}
            <div className="glass-card overflow-hidden">
              {/* Window Header */}
              <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/[0.06]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <div className="flex-1 text-center">
                  <span className="text-xs text-slate-muted font-medium">JusticeAI Assistant</span>
                </div>
                <div className="w-2 h-2 rounded-full bg-accent-teal animate-pulse" />
              </div>

              {/* Chat Content */}
              <div ref={containerRef} className="p-5 space-y-4 max-h-[480px] overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
                {/* System message */}
                <div className="text-center">
                  <span className="text-xs text-slate-muted bg-white/[0.03] px-3 py-1 rounded-full">
                    AI Legal Consultation
                  </span>
                </div>

                {/* User message */}
                {(phase !== 'idle') && (
                  <motion.div
                    className="flex justify-end"
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="max-w-[80%] bg-gradient-to-r from-accent-indigo to-accent-blue px-4 py-3 rounded-2xl rounded-br-md text-white text-sm">
                      {userMessage}
                    </div>
                  </motion.div>
                )}

                {/* AI typing indicator */}
                {phase === 'thinking' && (
                  <motion.div
                    className="flex justify-start"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="glass-card rounded-2xl rounded-bl-md">
                      <TypingIndicator />
                    </div>
                  </motion.div>
                )}

                {/* AI response */}
                {(phase === 'typing' || phase === 'done') && (
                  <motion.div
                    className="flex justify-start"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="max-w-[90%] glass-card rounded-2xl rounded-bl-md px-5 py-4 text-sm text-slate-text leading-relaxed">
                      {formatText(displayedResponse)}
                      {phase === 'typing' && (
                        <motion.span
                          className="inline-block w-0.5 h-4 bg-accent-indigo ml-0.5 align-text-bottom"
                          animate={{ opacity: [0, 1, 0] }}
                          transition={{ duration: 0.8, repeat: Infinity }}
                        />
                      )}
                    </div>
                  </motion.div>
                )}

              </div>

              {/* Input bar */}
              <div className="border-t border-white/[0.06] px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-white/[0.04] rounded-xl px-4 py-2.5 text-sm text-slate-muted border border-white/[0.06]">
                    Ask a legal question...
                  </div>
                  <button className="w-10 h-10 rounded-xl bg-gradient-to-r from-accent-indigo to-accent-blue flex items-center justify-center text-white hover:shadow-glow-sm transition-shadow">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
