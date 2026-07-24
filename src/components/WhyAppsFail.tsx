import { motion } from 'framer-motion';
import { Landmark, LineChart, Wallet, UserCheck } from 'lucide-react';
import { Section, Eyebrow, fadeUp, stagger } from './ui';

const FAILS = [
  { icon: Landmark, title: 'Banks', desc: 'Only help you save.' },
  { icon: LineChart, title: 'Investment Apps', desc: 'Only help you invest.' },
  { icon: Wallet, title: 'Budget Apps', desc: 'Only track spending.' },
  { icon: UserCheck, title: 'Financial Advisors', desc: 'Expensive and difficult to access.' },
];

export default function WhyAppsFail() {
  return (
    <Section id="features" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
        <Eyebrow>The Problem</Eyebrow>
        <motion.h2 variants={fadeUp} className="max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Why current finance apps fail
        </motion.h2>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FAILS.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-24 glass p-6"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-rose-500/10 blur-2xl transition-opacity group-hover:opacity-60" />
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-rose-300/80">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/45">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} className="mt-16 text-center">
          <p className="text-2xl font-medium tracking-tight text-white/70 sm:text-3xl md:text-4xl">
            Nobody manages your <span className="text-gradient-brand">complete financial life.</span>
          </p>
        </motion.div>
      </motion.div>
    </Section>
  );
}
