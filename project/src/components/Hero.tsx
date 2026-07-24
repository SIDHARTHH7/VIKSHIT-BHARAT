import { motion, type Variants } from 'framer-motion';
import { Play, Sparkles, TrendingUp, Target, ShieldCheck, Droplet, Rocket } from 'lucide-react';
import { GlowButton, GlowOrbs, fadeUp, stagger } from './ui';

const floatCard: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  accent,
  className = '',
  delay = 0,
}: {
  icon: typeof TrendingUp;
  label: string;
  value: string;
  sub?: string;
  accent: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      custom={delay}
      variants={floatCard}
      className={`group relative overflow-hidden rounded-24 glass-strong p-4 ${className}`}
    >
      <div className={`absolute -right-6 -top-6 h-20 w-20 rounded-full ${accent} opacity-20 blur-2xl`} />
      <div className="flex items-center gap-2.5">
        <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${accent} bg-opacity-20`}>
          <Icon className="h-4 w-4 text-white" />
        </span>
        <span className="text-[11px] font-medium uppercase tracking-wider text-white/50">{label}</span>
      </div>
      <div className="mt-2.5 text-2xl font-semibold tracking-tight text-white">{value}</div>
      {sub && <div className="mt-0.5 text-xs text-white/45">{sub}</div>}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pt-32 pb-20 sm:px-8 sm:pt-40">
      <GlowOrbs />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-fade-b opacity-40" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left */}
        <motion.div variants={stagger} initial="hidden" animate="visible">
          <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-white/70">
            <span className="flex h-1.5 w-1.5 rounded-full bg-glow-cyan shadow-[0_0_8px_#22d3ee]" />
            AI Financial Operating System
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-[2.7rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-[4.2rem]"
          >
            Meet Your <span className="text-gradient-brand">Financial Twin.</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">
            Your AI Financial Twin understands your income, expenses, investments, debt, insurance,
            taxes, and life goals to help you make smarter financial decisions.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
            <GlowButton to="/create-twin">
              <Sparkles className="h-4 w-4" />
              Create My Twin
            </GlowButton>
            <GlowButton href="#demo" variant="ghost">
              <Play className="h-4 w-4" />
              Watch Demo
            </GlowButton>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 flex items-center gap-6 text-xs text-white/40">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-glow-cyan" /> Bank-level encryption</span>
            <span className="flex items-center gap-1.5"><span className="h-1 w-1 rounded-full bg-white/30" /> Privacy first</span>
          </motion.div>
        </motion.div>

        {/* Right — floating dashboard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* main panel */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative rounded-24 glass-strong p-5 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute -inset-px -z-10 rounded-24 bg-gradient-to-br from-brand-500/20 via-transparent to-glow-purple/20 blur-md" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
              </div>
              <span className="text-[11px] text-white/40">arthaos.ai/twin</span>
            </div>

            {/* Health score ring */}
            <div className="mt-5 flex items-center gap-5">
              <div className="relative h-24 w-24 shrink-0">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
                  <motion.circle
                    cx="50" cy="50" r="42" fill="none" stroke="url(#ringGrad)" strokeWidth="8" strokeLinecap="round"
                    strokeDasharray={264}
                    initial={{ strokeDashoffset: 264 }}
                    animate={{ strokeDashoffset: 264 - (264 * 91) / 100 }}
                    transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <defs>
                    <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#22d3ee" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-white">91</span>
                  <span className="text-[10px] text-white/40">/100</span>
                </div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-white/40">Financial Health</div>
                <div className="mt-1 text-lg font-semibold text-white">Excellent</div>
                <div className="text-xs text-emerald-400/80">+4 since last month</div>
              </div>
            </div>

            {/* stat grid */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <StatCard icon={TrendingUp} label="Net Worth" value="₹18.4L" accent="bg-glow-blue" delay={0} />
              <StatCard icon={Target} label="Dream Progress" value="68%" accent="bg-brand-500" delay={1} />
              <StatCard icon={ShieldCheck} label="Emergency Fund" value="Complete" accent="bg-emerald-500" delay={2} />
              <StatCard icon={Droplet} label="Money Leaks" value="₹3,820" sub="/month" accent="bg-rose-500" delay={3} />
            </div>
          </motion.div>

          {/* floating side card */}
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute -bottom-6 -left-4 hidden rounded-24 glass-strong p-3.5 sm:block"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-glow-purple/30">
                <Rocket className="h-4 w-4 text-glow-purple" />
              </span>
              <div>
                <div className="text-[11px] text-white/45">Retirement</div>
                <div className="text-sm font-semibold text-white">4 Years Ahead</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
