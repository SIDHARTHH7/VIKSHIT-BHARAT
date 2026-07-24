import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TrendingUp, Target, Droplet, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { useOnboarding } from '@/context/OnboardingContext';
import { GlowOrbs, fadeUp, stagger } from '@/components/ui';
import AppNavbar from '@/components/AppNavbar';
import PageTransition from '@/components/PageTransition';

const STATS = [
  { icon: ShieldCheck, label: 'Financial Health', value: '91', sub: '/ 100', accent: 'from-brand-500 to-glow-purple' },
  { icon: TrendingUp, label: 'Net Worth', value: '₹18.4L', sub: '+12% this year', accent: 'from-glow-blue to-cyan-400' },
  { icon: Target, label: 'Dream Progress', value: '68%', sub: 'On track', accent: 'from-emerald-500 to-teal-400' },
  { icon: Droplet, label: 'Money Leak', value: '₹3,820', sub: '/month', accent: 'from-rose-500 to-orange-400' },
];

export default function Dashboard() {
  const { data } = useOnboarding();
  const name = data.name || 'there';

  return (
    <PageTransition>
      <div className="relative min-h-screen overflow-hidden bg-ink-900 pt-28">
        <GlowOrbs />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-fade-b opacity-20" />
        <AppNavbar />

        <div className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            {/* Welcome */}
            <motion.div variants={fadeUp} className="text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-white/70">
                <Sparkles className="h-3.5 w-3.5 text-glow-cyan" />
                Your Artha Twin™ is ready
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
                Welcome, <span className="text-gradient-brand">{name}</span>
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-base text-white/55 sm:text-lg">
                Your Artha Twin™ has analyzed your finances and built your personalized financial
                operating system. Here's your snapshot.
              </p>
            </motion.div>

            {/* Stats grid */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  custom={i}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-24 glass-strong p-6"
                >
                  <div className={`absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${s.accent} opacity-20 blur-2xl`} />
                  <div className="flex items-center gap-3">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${s.accent} bg-opacity-20`}>
                      <s.icon className="h-5 w-5 text-white" />
                    </span>
                    <span className="text-xs font-medium uppercase tracking-wider text-white/50">{s.label}</span>
                  </div>
                  <div className="mt-4 text-4xl font-bold tracking-tight text-white">{s.value}</div>
                  <div className="mt-1 text-sm text-white/45">{s.sub}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div variants={fadeUp} className="mt-12 text-center">
              <Link
                to="/experts"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 to-glow-purple px-8 py-4 text-base font-semibold text-white shadow-[0_8px_30px_rgba(99,102,241,0.45)] transition-all hover:shadow-[0_8px_40px_rgba(139,92,246,0.6)] hover:brightness-110"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative z-10 flex items-center gap-2">
                  Explore Dashboard
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
