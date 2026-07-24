import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Check } from 'lucide-react';
import { GlowOrbs } from '@/components/ui';

const STAGES = [
  { label: 'Analyzing Income', duration: 600 },
  { label: 'Analyzing Spending', duration: 600 },
  { label: 'Analyzing Goals', duration: 600 },
  { label: 'Understanding Risk', duration: 600 },
  { label: 'Building Financial Twin', duration: 700 },
  { label: 'Generating AI Recommendations', duration: 700 },
];

export default function TwinCreation({ onDone }: { onDone: () => void }) {
  const [current, setCurrent] = useState(0);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (current < STAGES.length) {
      const timer = setTimeout(() => {
        setCurrent((c) => c + 1);
      }, STAGES[current].duration);
      return () => clearTimeout(timer);
    } else {
      setComplete(true);
      const done = setTimeout(onDone, 800);
      return () => clearTimeout(done);
    }
  }, [current, onDone]);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink-900 px-5">
      <GlowOrbs />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-fade-b opacity-30" />

      {/* Pulsing orb */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative mb-10"
      >
        <div className="absolute -inset-8 -z-10 rounded-full bg-gradient-to-br from-brand-500/40 to-glow-purple/40 blur-2xl" />
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            boxShadow: [
              '0 0 40px rgba(99,102,241,0.5)',
              '0 0 80px rgba(139,92,246,0.7)',
              '0 0 40px rgba(99,102,241,0.5)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-500 to-glow-purple"
        >
          {complete ? (
            <Check className="h-12 w-12 text-white" strokeWidth={3} />
          ) : (
            <Sparkles className="h-12 w-12 text-white" />
          )}
        </motion.div>
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center text-3xl font-semibold tracking-tight text-white sm:text-4xl"
      >
        {complete ? (
          <span className="text-gradient-brand">Complete</span>
        ) : (
          <>Creating Your <span className="text-gradient-brand">Artha Twin™</span></>
        )}
      </motion.h1>

      {/* Stages */}
      <div className="mt-10 w-full max-w-md space-y-3">
        {STAGES.map((stage, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <div key={stage.label} className="flex items-center gap-3">
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all ${
                done ? 'bg-emerald-500/20' : active ? 'bg-brand-500/20' : 'bg-white/5'
              }`}>
                {done ? (
                  <Check className="h-4 w-4 text-emerald-400" strokeWidth={3} />
                ) : active ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    className="h-3.5 w-3.5 rounded-full border-2 border-brand-400 border-t-transparent"
                  />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                )}
              </span>

              <div className="flex-1">
                <div className={`text-sm font-medium transition-colors ${
                  done ? 'text-white/50' : active ? 'text-white' : 'text-white/30'
                }`}>
                  {stage.label}
                </div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-glow-purple"
                    initial={{ width: '0%' }}
                    animate={{ width: done ? '100%' : active ? '100%' : '0%' }}
                    transition={{ duration: done ? 0.3 : stage.duration / 1000, ease: 'easeInOut' }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {complete && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-sm text-white/50"
          >
            Taking you to your dashboard...
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
