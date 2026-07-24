import { motion } from 'framer-motion';
import {
  Wallet, TrendingDown, Target, Shield, Landmark, LineChart, Receipt, PiggyBank,
  CalendarHeart, Sparkles,
} from 'lucide-react';
import { Section, Eyebrow, SectionTitle, SectionSubtitle, fadeUp, stagger } from './ui';

const TWIN_ITEMS = [
  { icon: Wallet, label: 'Income' },
  { icon: TrendingDown, label: 'Expenses' },
  { icon: Target, label: 'Goals' },
  { icon: Shield, label: 'Insurance' },
  { icon: Landmark, label: 'Loans' },
  { icon: LineChart, label: 'Investments' },
  { icon: Receipt, label: 'Taxes' },
  { icon: PiggyBank, label: 'Retirement' },
  { icon: CalendarHeart, label: 'Life Events' },
  { icon: Sparkles, label: 'Future Planning' },
];

export default function FinancialTwin() {
  return (
    <Section id="twin" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
        <Eyebrow>Financial Twin</Eyebrow>
        <SectionTitle>Your entire financial life, in one AI twin.</SectionTitle>
        <SectionSubtitle>
          Connect your accounts once. Your Financial Twin continuously understands every corner of your
          finances — and keeps it all in sync as life changes.
        </SectionSubtitle>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          {/* Phone mockup */}
          <motion.div variants={fadeUp} className="flex justify-center">
            <div className="relative">
              {/* glow */}
              <div className="absolute -inset-10 -z-10 rounded-full bg-gradient-to-br from-brand-600/30 to-glow-purple/30 blur-[80px]" />

              {/* phone frame */}
              <div className="relative h-[560px] w-[280px] rounded-[44px] border border-white/15 bg-ink-800 p-3 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
                <div className="absolute left-1/2 top-3 h-6 w-28 -translate-x-1/2 rounded-full bg-ink-900" />
                <div className="h-full w-full overflow-hidden rounded-[34px] bg-gradient-to-b from-ink-700 to-ink-900 p-4 pt-10">
                  {/* header */}
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-glow-purple">
                      <Sparkles className="h-4 w-4 text-white" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-white">Financial Twin</div>
                      <div className="text-[10px] text-emerald-400/80">● Synced just now</div>
                    </div>
                  </div>

                  {/* items list */}
                  <div className="mt-5 space-y-2.5">
                    {TWIN_ITEMS.map((item, i) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                        className="flex items-center gap-3 rounded-2xl glass px-3 py-2.5"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                          <item.icon className="h-4 w-4 text-brand-300" />
                        </span>
                        <span className="text-xs font-medium text-white/80">{item.label}</span>
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-glow-cyan shadow-[0_0_6px_#22d3ee]" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* connection lines + copy */}
          <motion.div variants={fadeUp} className="relative">
            <div className="absolute -left-8 top-1/2 hidden h-px w-16 -translate-y-1/2 bg-gradient-to-r from-transparent to-brand-500/60 lg:block" />
            <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Ten dimensions. One connected view.
            </h3>
            <p className="mt-4 text-white/55 leading-relaxed">
              Your Financial Twin doesn't just list accounts — it understands how they interact. A new
              loan changes your retirement timeline. A life event shifts your insurance needs. The Twin
              sees the ripple effects across your entire financial life instantly.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {TWIN_ITEMS.slice(0, 6).map((item) => (
                <div key={item.label} className="flex items-center gap-2.5 rounded-2xl glass px-3.5 py-3">
                  <item.icon className="h-4 w-4 text-brand-300" />
                  <span className="text-sm text-white/75">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
}
