import { motion } from 'framer-motion';
import { Utensils, Repeat, ShoppingBag, Plane, Ticket, TrendingDown } from 'lucide-react';
import { Section, Eyebrow, SectionTitle, SectionSubtitle, fadeUp, stagger } from './ui';

const LEAKS = [
  { icon: Utensils, label: 'Food Delivery', amount: '₹2,400', note: '3x weekly' },
  { icon: Repeat, label: 'Subscriptions', amount: '₹890', note: '4 unused' },
  { icon: ShoppingBag, label: 'Shopping', amount: '₹1,150', note: 'impulse buys' },
  { icon: Plane, label: 'Travel', amount: '₹620', note: 'overpriced fares' },
  { icon: Ticket, label: 'Unused Memberships', amount: '₹340', note: 'gym + ott' },
];

export default function MoneyLeak() {
  return (
    <Section id="leaks" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
        <Eyebrow>Money Leak Detector</Eyebrow>
        <SectionTitle>Stop losing money without realizing it.</SectionTitle>
        <SectionSubtitle>
          Your Financial Twin silently watches for wasted spend and shows you exactly how much it
          could become if invested instead.
        </SectionSubtitle>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          {/* leak cards */}
          <div className="grid gap-3 sm:grid-cols-2">
            {LEAKS.map((l, i) => (
              <motion.div
                key={l.label}
                custom={i}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-24 glass p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-300">
                    <l.icon className="h-5 w-5" />
                  </span>
                  <span className="text-lg font-semibold text-white">{l.amount}</span>
                </div>
                <div className="mt-3 text-sm font-medium text-white/80">{l.label}</div>
                <div className="text-xs text-white/40">{l.note}</div>
              </motion.div>
            ))}
          </div>

          {/* wealth lost card */}
          <motion.div variants={fadeUp} className="relative flex flex-col justify-between overflow-hidden rounded-24 glass-strong p-6">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-rose-500/20 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-emerald-500/15 blur-3xl" />

            <div className="relative">
              <div className="flex items-center gap-2 text-rose-300">
                <TrendingDown className="h-5 w-5" />
                <span className="text-xs font-medium uppercase tracking-wider">Potential Wealth Lost</span>
              </div>
              <div className="mt-4 text-5xl font-bold tracking-tight text-white">₹1.82 Cr</div>
              <div className="mt-1 text-sm text-white/45">over 30 years, if left uninvested</div>
            </div>

            {/* animated flow into investments */}
            <div className="relative mt-6">
              <div className="mb-2 flex items-center justify-between text-xs text-white/40">
                <span>Wasted spend</span>
                <span>Investments</span>
              </div>
              <div className="relative h-2 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400"
                  animate={{ x: ['-100%', '300%'] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
              <div className="mt-3 rounded-2xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                Redirecting ₹3,820/mo into SIPs grows to ₹1.82 Cr in 30 years.
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
}
