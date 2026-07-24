import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  LineChart, Receipt, ShieldCheck, Landmark, GraduationCap, PiggyBank,
  Briefcase, Building2, Calendar,
} from 'lucide-react';
import { Section, Eyebrow, SectionTitle, SectionSubtitle, fadeUp, stagger, GlowButton } from './ui';

const EXPERTS = [
  { icon: LineChart, title: 'Investment Expert', tags: ['Portfolio Planning', '15+ Years Experience'] },
  { icon: Receipt, title: 'Tax Expert', tags: ['Income Tax', 'Capital Gains'] },
  { icon: ShieldCheck, title: 'Insurance Expert', tags: ['Health', 'Life', 'Claims'] },
  { icon: Landmark, title: 'Loan Expert', tags: ['Home Loan', 'Education Loan', 'EMI Planning'] },
  { icon: GraduationCap, title: 'Study Abroad Expert', tags: ['Germany', 'USA', 'Canada', 'Education Budget'] },
  { icon: PiggyBank, title: 'Retirement Planner', tags: ['Financial Freedom', 'Retirement Corpus'] },
  { icon: Briefcase, title: 'Business Finance Expert', tags: ['Cash Flow', 'Fundraising', 'Pricing'] },
  { icon: Building2, title: 'Real Estate Expert', tags: ['Property Planning', 'Mortgage', 'Investment'] },
];

export default function Experts() {
  return (
    <Section id="experts" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <Eyebrow>Human Expert Network</Eyebrow>
        <SectionTitle>
          AI when you need speed.<br />
          <span className="text-gradient-brand">Experts when you need experience.</span>
        </SectionTitle>
        <SectionSubtitle>
          ArthaOS combines powerful AI with experienced financial professionals so users receive both
          intelligent insights and real-world guidance.
        </SectionSubtitle>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTS.map((e, i) => (
            <motion.div
              key={e.title}
              custom={i}
              variants={fadeUp}
              className="group relative flex flex-col overflow-hidden rounded-24 glass p-5 transition-all hover:bg-white/[0.06]"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-600/15 blur-2xl opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-white/10 to-white/5 text-brand-300">
                <e.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-white">{e.title}</h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {e.tags.map((t) => (
                  <span key={t} className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-white/55">
                    {t}
                  </span>
                ))}
              </div>
              <Link
                to="/create-twin"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-2.5 text-sm font-medium text-white/80 transition-all hover:border-brand-500/40 hover:bg-brand-500/10 hover:text-white"
              >
                <Calendar className="h-4 w-4" />
                Book Session
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} className="mt-14 text-center">
          <p className="text-xl font-medium tracking-tight text-white/70 sm:text-2xl">
            One Platform. <span className="text-gradient-brand">AI Intelligence.</span> Real Human Expertise.
          </p>
          <div className="mt-6 flex justify-center">
            <GlowButton to="/create-twin">Connect with an Expert</GlowButton>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
