import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, ShieldCheck, CreditCard, TrendingUp, Star, Flame } from 'lucide-react';
import { Section, Eyebrow, SectionTitle, SectionSubtitle, fadeUp, stagger } from './ui';

const MILESTONES = [
  {
    icon: MapPin,
    label: 'Where You Are',
    title: 'Current Position',
    desc: 'SAHARA maps your full financial picture — income, expenses, debt, savings, and goals.',
    accent: 'from-white/10 to-white/5',
    glow: 'bg-white/10',
    iconColor: 'text-white/70',
    step: 0,
  },
  {
    icon: ShieldCheck,
    label: 'Step 1',
    title: 'Emergency Fund',
    desc: '3–6 months of expenses secured so unexpected events never derail your future.',
    accent: 'from-glow-cyan/20 to-glow-cyan/5',
    glow: 'bg-glow-cyan/15',
    iconColor: 'text-glow-cyan',
    step: 1,
  },
  {
    icon: CreditCard,
    label: 'Step 2',
    title: 'Debt Freedom',
    desc: 'Smart repayment strategies to eliminate high-interest debt and free up cash flow.',
    accent: 'from-emerald-500/20 to-emerald-500/5',
    glow: 'bg-emerald-500/15',
    iconColor: 'text-emerald-400',
    step: 2,
  },
  {
    icon: TrendingUp,
    label: 'Step 3',
    title: 'Investment Ready',
    desc: 'With a clean foundation, SAHARA builds a diversified investment strategy suited to your risk profile.',
    accent: 'from-brand-500/20 to-brand-500/5',
    glow: 'bg-brand-500/15',
    iconColor: 'text-brand-300',
    step: 3,
  },
  {
    icon: Star,
    label: 'Step 4',
    title: 'Wealth Growth',
    desc: 'Compounding kicks in. Your money works harder than you do.',
    accent: 'from-glow-purple/20 to-glow-purple/5',
    glow: 'bg-glow-purple/15',
    iconColor: 'text-glow-purple',
    step: 4,
  },
  {
    icon: Flame,
    label: 'Destination',
    title: 'Financial Freedom',
    desc: 'The point where your investments generate enough to sustain your lifestyle — forever.',
    accent: 'from-amber-400/20 to-amber-400/5',
    glow: 'bg-amber-400/15',
    iconColor: 'text-amber-400',
    step: 5,
  },
];

function RoadmapCard({
  milestone,
  index,
  isLast,
}: {
  milestone: (typeof MILESTONES)[0];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className="relative flex items-start gap-0">
      {/* Left column */}
      <div className={`hidden w-[calc(50%-2rem)] flex-col lg:flex ${isEven ? 'items-end pr-8' : 'items-start pl-8 order-last'}`}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? 40 : -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={`group relative max-w-sm overflow-hidden rounded-24 glass p-6 transition-all duration-300 hover:bg-white/[0.07] ${isEven ? 'text-right' : ''}`}
        >
          <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${milestone.accent} opacity-0 transition-opacity group-hover:opacity-100`} />
          <div className={`text-[11px] font-medium uppercase tracking-[0.15em] text-white/35 ${isEven ? 'text-right' : ''}`}>{milestone.label}</div>
          <h3 className="mt-2 text-lg font-semibold text-white">{milestone.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/50">{milestone.desc}</p>
        </motion.div>
      </div>

      {/* Center spine */}
      <div className="relative flex w-16 flex-col items-center lg:w-16">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full ring-2 ring-white/10 ${milestone.glow}`}
        >
          <milestone.icon className={`h-6 w-6 ${milestone.iconColor}`} />
          {inView && (
            <motion.div
              initial={{ scale: 1.5, opacity: 0.6 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className={`absolute inset-0 rounded-full ${milestone.glow}`}
            />
          )}
        </motion.div>
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0, originY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="w-px flex-1 bg-gradient-to-b from-white/15 to-transparent"
            style={{ minHeight: 48 }}
          />
        )}
      </div>

      {/* Right column */}
      <div className={`hidden w-[calc(50%-2rem)] flex-col lg:flex ${isEven ? 'items-start pl-8' : 'items-end pr-8 order-first'}`} />

      {/* Mobile card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`group relative flex-1 overflow-hidden rounded-24 glass p-5 transition-all duration-300 hover:bg-white/[0.07] lg:hidden ${isLast ? '' : 'mb-4'}`}
      >
        <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${milestone.accent} opacity-0 transition-opacity group-hover:opacity-100`} />
        <div className="text-[11px] font-medium uppercase tracking-[0.15em] text-white/35">{milestone.label}</div>
        <h3 className="mt-2 text-base font-semibold text-white">{milestone.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-white/50">{milestone.desc}</p>
      </motion.div>
    </div>
  );
}

export default function FinancialRoadmap() {
  return (
    <Section id="roadmap" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
        <Eyebrow>Financial Roadmap</Eyebrow>
        <SectionTitle>
          Every great financial journey<br />
          <span className="text-gradient-brand">starts with a clear path.</span>
        </SectionTitle>
        <SectionSubtitle>
          SAHARA guides you through every milestone — from financial stability to complete freedom.
        </SectionSubtitle>
      </motion.div>

      <div className="relative mt-16 flex flex-col">
        {/* Desktop vertical spine background line */}
        <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-white/5 via-white/10 to-transparent lg:block" />

        {MILESTONES.map((m, i) => (
          <div key={m.title} className={`${i < MILESTONES.length - 1 ? 'mb-8 lg:mb-12' : ''}`}>
            <RoadmapCard milestone={m} index={i} isLast={i === MILESTONES.length - 1} />
            {/* Desktop card in correct column */}
            {i % 2 === 0 ? (
              <div className="pointer-events-none hidden lg:block" />
            ) : null}
          </div>
        ))}
      </div>
    </Section>
  );
}
