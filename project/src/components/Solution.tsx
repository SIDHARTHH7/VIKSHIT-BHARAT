import { motion } from 'framer-motion';
import { User, Bot, Brain, Compass, Flag } from 'lucide-react';
import { Section, Eyebrow, fadeUp, stagger } from './ui';

const FLOW = [
  { icon: User, label: 'You', color: 'from-sky-400 to-blue-500' },
  { icon: Bot, label: 'Financial Twin', color: 'from-brand-400 to-brand-600' },
  { icon: Brain, label: 'AI Analysis', color: 'from-violet-400 to-purple-500' },
  { icon: Compass, label: 'Expert Guidance', color: 'from-fuchsia-400 to-pink-500' },
  { icon: Flag, label: 'Financial Freedom', color: 'from-emerald-400 to-teal-500' },
];

export default function Solution() {
  return (
    <Section id="solution" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
        <Eyebrow>Our Solution</Eyebrow>
        <motion.h2 variants={fadeUp} className="max-w-3xl text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
          One Platform.<br />
          One Financial Twin.<br />
          <span className="text-gradient-brand">One Complete Financial Life.</span>
        </motion.h2>

        <div className="mt-16 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-0 sm:space-x-2">
          {FLOW.map((step, i) => (
            <div key={step.label} className="flex flex-col items-center gap-3 sm:flex-row">
              <motion.div
                custom={i}
                variants={fadeUp}
                className="flex flex-col items-center gap-3"
              >
                <div className={`relative flex h-20 w-20 items-center justify-center rounded-24 bg-gradient-to-br ${step.color} p-[1px]`}>
                  <div className="flex h-full w-full items-center justify-center rounded-[22px] bg-ink-900/80 backdrop-blur">
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className={`absolute -inset-2 -z-10 rounded-24 bg-gradient-to-br ${step.color} opacity-30 blur-xl`} />
                </div>
                <span className="text-sm font-medium text-white/70">{step.label}</span>
              </motion.div>

              {i < FLOW.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="hidden sm:block"
                >
                  <svg width="48" height="24" viewBox="0 0 48 24" fill="none" className="text-brand-400/50">
                    <path d="M2 12 H40" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
                    <path d="M36 7 L44 12 L36 17" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="block sm:hidden">↓</div>
                </motion.div>
              )}
              {i < FLOW.length - 1 && (
                <div className="text-2xl text-brand-400/40 sm:hidden">↓</div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
