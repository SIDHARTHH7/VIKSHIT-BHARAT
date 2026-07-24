import { motion } from 'framer-motion';
import {
  LineChart, Receipt, ShieldCheck, Landmark, GraduationCap, PiggyBank,
  Briefcase, Building2, Calendar, Star,
} from 'lucide-react';
import { GlowOrbs, fadeUp, stagger, Section } from '@/components/ui';
import AppNavbar from '@/components/AppNavbar';
import PageTransition from '@/components/PageTransition';

const EXPERTS = [
  { icon: LineChart, title: 'Investment Expert', tags: ['Portfolio Planning', '15+ Years Experience'], rating: 4.9, sessions: 320 },
  { icon: Receipt, title: 'Tax Expert', tags: ['Income Tax', 'Capital Gains'], rating: 4.8, sessions: 210 },
  { icon: ShieldCheck, title: 'Insurance Expert', tags: ['Health', 'Life', 'Claims'], rating: 4.9, sessions: 180 },
  { icon: Landmark, title: 'Loan Expert', tags: ['Home Loan', 'Education Loan', 'EMI Planning'], rating: 4.7, sessions: 150 },
  { icon: GraduationCap, title: 'Study Abroad Expert', tags: ['Germany', 'USA', 'Canada', 'Education Budget'], rating: 4.9, sessions: 95 },
  { icon: PiggyBank, title: 'Retirement Planner', tags: ['Financial Freedom', 'Retirement Corpus'], rating: 4.8, sessions: 140 },
  { icon: Briefcase, title: 'Business Finance Expert', tags: ['Cash Flow', 'Fundraising', 'Pricing'], rating: 4.7, sessions: 88 },
  { icon: Building2, title: 'Real Estate Expert', tags: ['Property Planning', 'Mortgage', 'Investment'], rating: 4.8, sessions: 112 },
];

export default function ExpertsPage() {
  return (
    <PageTransition>
      <div className="relative min-h-screen overflow-hidden bg-ink-900 pt-28">
        <GlowOrbs />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-fade-b opacity-20" />
        <AppNavbar />

        <Section id="experts-marketplace" className="pb-20">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-brand-200">
              <span className="h-1.5 w-1.5 rounded-full bg-glow-cyan shadow-[0_0_8px_#22d3ee]" />
              Expert Marketplace
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
              Talk to a human expert whenever you need one.
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-5 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg">
              Your AI Twin handles the day-to-day. When a decision needs real-world experience —
              buying a home, planning taxes, studying abroad — book a 1:1 session with a verified expert.
            </motion.p>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {EXPERTS.map((e, i) => (
                <motion.div
                  key={e.title}
                  custom={i}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col overflow-hidden rounded-24 glass p-5 transition-all hover:bg-white/[0.06]"
                >
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-600/15 blur-2xl opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-white/10 to-white/5 text-brand-300">
                      <e.icon className="h-6 w-6" />
                    </span>
                    <div className="flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-300">
                      <Star className="h-3 w-3 fill-amber-300" />
                      {e.rating}
                    </div>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">{e.title}</h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {e.tags.map((t) => (
                      <span key={t} className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-white/55">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 text-xs text-white/35">{e.sessions} sessions booked</div>
                  <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-2.5 text-sm font-medium text-white/80 transition-all hover:border-brand-500/40 hover:bg-brand-500/10 hover:text-white">
                    <Calendar className="h-4 w-4" />
                    Book Session
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Section>
      </div>
    </PageTransition>
  );
}
