'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const scanSteps = [
  { label: 'OCR Extraction', detail: 'Extracting text from document', progress: 100, delay: 0 },
  { label: 'Key Points Detection', detail: '12 key clauses identified', progress: 100, delay: 0.4 },
  { label: 'Rights Explanation', detail: 'Mapping to legal framework', progress: 100, delay: 0.8 },
  { label: 'Recommended Actions', detail: '5 action items generated', progress: 100, delay: 1.2 },
];

function ProgressBar({ label, detail, targetProgress, delay, isActive }: {
  label: string;
  detail: string;
  targetProgress: number;
  delay: number;
  isActive: boolean;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= targetProgress) {
            clearInterval(interval);
            return targetProgress;
          }
          return prev + 2;
        });
      }, 20);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(timer);
  }, [isActive, targetProgress, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isActive ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay: delay }}
    >
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          {progress >= 100 ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-5 h-5 rounded-full bg-accent-teal/20 flex items-center justify-center"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#14B8A6" strokeWidth="3">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </motion.div>
          ) : (
            <div className="w-5 h-5 rounded-full border border-accent-indigo/30 flex items-center justify-center">
              <motion.div
                className="w-2 h-2 rounded-full bg-accent-indigo"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </div>
          )}
          <span className="text-sm font-medium text-white">{label}</span>
        </div>
        <span className="text-xs text-slate-muted">{progress}%</span>
      </div>
      <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden ml-7">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent-indigo to-accent-teal"
          style={{ width: `${progress}%` }}
        />
      </div>
      {progress >= 100 && (
        <motion.p
          className="text-xs text-slate-muted mt-1.5 ml-7"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {detail}
        </motion.p>
      )}
    </motion.div>
  );
}

export default function DocumentShowcase() {
  const [isUploaded, setIsUploaded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setIsUploaded(true), 1200);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <section className="relative py-28 lg:py-36">
      <div className="section-container">
        <ScrollReveal className="text-center mb-14">
          <span className="text-sm font-semibold text-accent-teal tracking-wider uppercase mb-4 block">
            Document Intelligence
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-5">
            Upload. <span className="gradient-text">Analyze.</span> Understand.
          </h2>
          <p className="text-slate-text text-lg max-w-2xl mx-auto">
            Our AI reads your legal documents, extracts critical information,
            and explains your rights in plain language.
          </p>
        </ScrollReveal>

        <div ref={ref} className="max-w-3xl mx-auto">
          <ScrollReveal delay={0.2}>
            <div className="glass-card overflow-hidden">
              {/* Upload State */}
              {!isUploaded && (
                <motion.div
                  className="p-12 text-center"
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <div className="border-2 border-dashed border-white/10 rounded-2xl p-10 hover:border-accent-indigo/30 transition-colors">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto text-accent-indigo/60 mb-4">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                      </svg>
                    </motion.div>
                    <p className="text-white font-medium mb-1">Drop your document here</p>
                    <p className="text-slate-muted text-sm">PDF, Image, or Word document</p>
                  </div>
                </motion.div>
              )}

              {/* Analysis State */}
              {isUploaded && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-8"
                >
                  {/* Document preview header */}
                  <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/[0.06]">
                    <div className="w-12 h-14 rounded-lg bg-gradient-to-br from-accent-indigo/20 to-accent-blue/20 flex items-center justify-center border border-accent-indigo/20">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent-indigo">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14,2 14,8 20,8" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">traffic_challan_2024.pdf</p>
                      <p className="text-slate-muted text-xs">245 KB • Uploaded just now</p>
                    </div>
                    <div className="flex items-center gap-2 text-accent-teal text-xs font-medium">
                      <motion.div
                        className="w-2 h-2 rounded-full bg-accent-teal"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                      Analyzing
                    </div>
                  </div>

                  {/* Progress Steps */}
                  <div className="space-y-5">
                    {scanSteps.map((step) => (
                      <ProgressBar
                        key={step.label}
                        label={step.label}
                        detail={step.detail}
                        targetProgress={step.progress}
                        delay={step.delay}
                        isActive={isUploaded}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
