import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  LineChart, Receipt, ShieldCheck, Landmark, GraduationCap, PiggyBank,
  Briefcase, Building2, Calendar, BadgeCheck, Globe, Clock,
} from 'lucide-react';
import { Section, Eyebrow, SectionTitle, SectionSubtitle, fadeUp, stagger, GlowButton } from './ui';

const EXPERTS = [
  {
    icon: LineChart,
    title: 'Financial Planner',
    experience: '14 years',
    languages: ['English', 'Hindi'],
    specializations: ['Holistic Planning', 'Goal Mapping', 'Wealth Strategy'],
    availability: 'Mon – Fri',
    accentGlow: 'bg-brand-500/15',
    accentIcon: 'text-brand-300',
  },
  {
    icon: Landmark,
    title: 'Investment Strategist',
    experience: '11 years',
    languages: ['English', 'Hindi', 'Tamil'],
    specializations: ['Equity', 'Mutual Funds', 'Portfolio Rebalancing'],
    availability: 'Tue – Sat',
    accentGlow: 'bg-glow-cyan/15',
    accentIcon: 'text-glow-cyan',
  },
  {
    icon: Receipt,
    title: 'Tax Expert',
    experience: '9 years',
    languages: ['English', 'Hindi'],
    specializations: ['Income Tax', 'Capital Gains', 'Tax Harvesting'],
    availability: 'Mon – Sat',
    accentGlow: 'bg-emerald-500/15',
    accentIcon: 'text-emerald-400',
  },
  {
    icon: ShieldCheck,
    title: 'Insurance Advisor',
    experience: '12 years',
    languages: ['English', 'Kannada', 'Hindi'],
    specializations: ['Term Life', 'Health Cover', 'Claims Support'],
    availability: 'Mon – Fri',
    accentGlow: 'bg-glow-purple/15',
    accentIcon: 'text-glow-purple',
  },
  {
    icon: PiggyBank,
    title: 'Retirement Planner',
    experience: '16 years',
    languages: ['English', 'Hindi'],
    specializations: ['NPS', 'Retirement Corpus', 'Financial Freedom'],
    availability: 'Wed – Sun',
    accentGlow: 'bg-amber-400/15',
    accentIcon: 'text-amber-400',
  },
  {
    icon: Building2,
    title: 'Property Consultant',
    experience: '10 years',
    languages: ['English', 'Marathi', 'Hindi'],
    specializations: ['Home Buying', 'Mortgage Planning', 'REITs'],
    availability: 'Mon – Sat',
    accentGlow: 'bg-rose-400/15',
    accentIcon: 'text-rose-400',
  },
  {
    icon: GraduationCap,
    title: 'Education Abroad Specialist',
    experience: '8 years',
    languages: ['English', 'Hindi', 'Telugu'],
    specializations: ['Germany', 'USA', 'Canada', 'Education Budget'],
    availability: 'Tue – Fri',
    accentGlow: 'bg-sky-400/15',
    accentIcon: 'text-sky-400',
  },
  {
    icon: Briefcase,
    title: 'Business Finance Advisor',
    experience: '13 years',
    languages: ['English', 'Hindi'],
    specializations: ['Cash Flow', 'Fundraising', 'Business Valuation'],
    availability: 'Mon – Fri',
    accentGlow: 'bg-orange-400/15',
    accentIcon: 'text-orange-400',
  },
] as const;

export default function Experts() {
  return (
    <Section id="experts" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
        <Eyebrow>SAHARA Expert Circle</Eyebrow>
        <SectionTitle>
          Real Experts.<br />
          Real Experience.<br />
          <span className="text-gradient-brand">Real Financial Guidance.</span>
        </SectionTitle>
        <SectionSubtitle>
          AI provides speed. Experienced professionals provide confidence. Book verified experts
          whenever you need major financial guidance.
        </SectionSubtitle>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTS.map((e, i) => (
            <motion.div
              key={e.title}
              custom={i}
              variants={fadeUp}
              className="group relative flex flex-col overflow-hidden rounded-24 glass p-5 transition-all duration-300 hover:bg-white/[0.07] hover:-translate-y-1"
            >
              <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full ${e.accentGlow} blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

              <div className="flex items-start justify-between">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${e.accentGlow} ring-1 ring-white/10`}>
                  <e.icon className={`h-6 w-6 ${e.accentIcon}`} />
                </span>
                <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-400 ring-1 ring-emerald-500/20">
                  <BadgeCheck className="h-3 w-3" />
                  Verified
                </span>
              </div>

              <h3 className="mt-4 text-base font-semibold text-white">{e.title}</h3>

              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2 text-[12px] text-white/45">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  <span>{e.experience} experience</span>
                </div>
                <div className="flex items-center gap-2 text-[12px] text-white/45">
                  <Globe className="h-3.5 w-3.5 shrink-0" />
                  <span>{e.languages.join(', ')}</span>
                </div>
                <div className="flex items-center gap-2 text-[12px] text-white/45">
                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                  <span>{e.availability}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {e.specializations.map((s) => (
                  <span key={s} className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-white/50 ring-1 ring-white/5">
                    {s}
                  </span>
                ))}
              </div>

              <Link
                to="/create-twin"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-2.5 text-sm font-medium text-white/80 transition-all hover:border-brand-500/40 hover:bg-brand-500/10 hover:text-white"
              >
                <Calendar className="h-4 w-4" />
                Book Consultation
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} className="mt-14 text-center">
          <p className="text-xl font-medium tracking-tight text-white/70 sm:text-2xl">
            One Platform. <span className="text-gradient-brand">AI Intelligence.</span> Real Human Expertise.
          </p>
          <div className="mt-6 flex justify-center">
            <GlowButton to="/experts">Meet All Experts</GlowButton>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
