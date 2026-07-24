import { motion } from 'framer-motion';
import { Trophy, BookOpen, Video, Zap, Target, MessageSquare } from 'lucide-react';
import { Section, Eyebrow, SectionTitle, SectionSubtitle, fadeUp, stagger } from './ui';

const COMMUNITY_CARDS = [
  {
    icon: Trophy,
    title: 'Financial Success Stories',
    desc: 'Real members sharing how SAHARA helped them hit milestones — first emergency fund, debt-free, first investment.',
    accent: 'from-amber-400/15 to-transparent',
    glow: 'bg-amber-400/10',
    iconColor: 'text-amber-400',
    tag: '4.2k stories',
  },
  {
    icon: BookOpen,
    title: 'Learning Resources',
    desc: 'Curated guides, deep-dives, and explainers on every financial topic — from SIPs to tax harvesting.',
    accent: 'from-brand-500/15 to-transparent',
    glow: 'bg-brand-500/10',
    iconColor: 'text-brand-300',
    tag: '200+ guides',
  },
  {
    icon: Video,
    title: 'Weekly Expert Sessions',
    desc: 'Live Q&A sessions with verified financial experts every week. Ask anything, learn from everyone.',
    accent: 'from-glow-cyan/15 to-transparent',
    glow: 'bg-glow-cyan/10',
    iconColor: 'text-glow-cyan',
    tag: 'Every week',
  },
  {
    icon: Zap,
    title: 'Community Challenges',
    desc: 'Monthly saving challenges, investment streaks, and debt-payoff sprints — with real accountability.',
    accent: 'from-emerald-500/15 to-transparent',
    glow: 'bg-emerald-500/10',
    iconColor: 'text-emerald-400',
    tag: 'Active now',
  },
  {
    icon: Target,
    title: 'Goal Sharing',
    desc: 'Share your financial goals, get encouragement, and celebrate milestones with people who get it.',
    accent: 'from-glow-purple/15 to-transparent',
    glow: 'bg-glow-purple/10',
    iconColor: 'text-glow-purple',
    tag: '12k goals shared',
  },
  {
    icon: MessageSquare,
    title: 'Financial Discussions',
    desc: 'Thoughtful, moderated conversations about money, investing, taxes, and life decisions.',
    accent: 'from-rose-400/15 to-transparent',
    glow: 'bg-rose-400/10',
    iconColor: 'text-rose-400',
    tag: 'Open daily',
  },
];

export default function Community() {
  return (
    <Section id="community" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
        <Eyebrow>SAHARA Community</Eyebrow>
        <SectionTitle>
          You are not alone on this<br />
          <span className="text-gradient-brand">financial journey.</span>
        </SectionTitle>
        <SectionSubtitle>
          A private, purpose-built community of people who take their financial future seriously.
          Learn together, grow together.
        </SectionSubtitle>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              custom={i}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-24 glass p-6 transition-all duration-300 hover:bg-white/[0.06]"
            >
              <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${card.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

              <div className="flex items-start justify-between">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.glow} ring-1 ring-white/10`}>
                  <card.icon className={`h-5 w-5 ${card.iconColor}`} />
                </span>
                <span className={`rounded-full ${card.glow} px-2.5 py-1 text-[11px] font-medium ${card.iconColor} ring-1 ring-white/10`}>
                  {card.tag}
                </span>
              </div>

              <h3 className="mt-5 text-base font-semibold text-white">{card.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/50">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
