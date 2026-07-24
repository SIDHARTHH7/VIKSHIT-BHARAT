import { motion } from 'framer-motion';
import { Shield, HeartPulse, CreditCard, PiggyBank, LineChart, Receipt, Rocket } from 'lucide-react';
import { Section, Eyebrow, SectionTitle, SectionSubtitle, fadeUp, stagger } from './ui';

const PILLARS = [
  { icon: Shield, label: 'Emergency Fund', status: 'Complete', tone: 'emerald' },
  { icon: HeartPulse, label: 'Insurance', status: 'Adequate', tone: 'emerald' },
  { icon: CreditCard, label: 'Debt', status: 'Low', tone: 'emerald' },
  { icon: PiggyBank, label: 'Savings', status: 'On Track', tone: 'sky' },
  { icon: LineChart, label: 'Investments', status: 'Growing', tone: 'sky' },
  { icon: Receipt, label: 'Tax Planning', status: 'Optimized', tone: 'violet' },
  { icon: Rocket, label: 'Retirement', status: '4 Yrs Ahead', tone: 'violet' },
];

const toneMap: Record<string, string> = {
  emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  sky: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  violet: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
};

export default function HealthScore() {
  return (
    <Section id="health" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
        <Eyebrow>Financial Health Score</Eyebrow>
        <SectionTitle>One score for your entire financial life.</SectionTitle>
        <SectionSubtitle>
          Not just net worth. ArthaOS scores every pillar of financial health and tells you exactly
          what to improve next.
        </SectionSubtitle>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Big ring */}
          <motion.div variants={fadeUp} className="flex justify-center">
            <div className="relative h-64 w-64">
              <div className="absolute -inset-8 -z-10 rounded-full bg-gradient-to-br from-brand-600/30 to-glow-purple/30 blur-[70px]" />
              <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
                <circle cx="100" cy="100" r="86" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
                <motion.circle
                  cx="100" cy="100" r="86" fill="none" stroke="url(#bigRing)" strokeWidth="12" strokeLinecap="round"
                  strokeDasharray={540}
                  initial={{ strokeDashoffset: 540 }}
                  whileInView={{ strokeDashoffset: 540 - (540 * 91) / 100 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                />
                <defs>
                  <linearGradient id="bigRing" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="50%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-6xl font-bold tracking-tight text-white">91</span>
                <span className="text-sm text-white/40">out of 100</span>
                <span className="mt-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-400">
                  Excellent
                </span>
              </div>
            </div>
          </motion.div>

          {/* Pillar cards */}
          <div className="grid gap-3 sm:grid-cols-2">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.label}
                custom={i}
                variants={fadeUp}
                className="flex items-center gap-3.5 rounded-24 glass p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5">
                  <p.icon className="h-5 w-5 text-brand-300" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-white">{p.label}</div>
                  <span className={`mt-1 inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${toneMap[p.tone]}`}>
                    {p.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
