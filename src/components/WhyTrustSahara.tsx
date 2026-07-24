import { motion } from 'framer-motion';
import { BadgeCheck, Eye, Lock, Brain } from 'lucide-react';
import { Section, Eyebrow, SectionTitle, SectionSubtitle, fadeUp, stagger } from './ui';

const TRUST_ITEMS = [
  {
    icon: Eye,
    title: 'Transparent Recommendations',
    desc: 'No hidden commissions. Every recommendation is made in your interest alone — never influenced by third-party incentives.',
    accent: 'from-glow-cyan/20 to-transparent',
    glow: 'bg-glow-cyan/10',
    iconColor: 'text-glow-cyan',
  },
  {
    icon: BadgeCheck,
    title: 'Expert Verification',
    desc: 'Every expert passes strict background checks, credential verification, and peer review before joining the SAHARA circle.',
    accent: 'from-brand-500/20 to-transparent',
    glow: 'bg-brand-500/10',
    iconColor: 'text-brand-300',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    desc: 'You always own your financial data. We never sell, rent, or share it. You can export or delete everything, any time.',
    accent: 'from-emerald-500/20 to-transparent',
    glow: 'bg-emerald-500/10',
    iconColor: 'text-emerald-400',
  },
  {
    icon: Brain,
    title: 'AI + Human',
    desc: 'Technology never replaces people. Our AI empowers better decisions — real experts provide the confidence to act on them.',
    accent: 'from-glow-purple/20 to-transparent',
    glow: 'bg-glow-purple/10',
    iconColor: 'text-glow-purple',
  },
];

export default function WhyTrustSahara() {
  return (
    <Section id="trust" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <Eyebrow>Why Trust SAHARA</Eyebrow>
        <SectionTitle>Built Around Trust.</SectionTitle>
        <SectionSubtitle>
          Every decision we make as a company starts with one question: is this in our users' best
          interest? Here's how that shows up in our product.
        </SectionSubtitle>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-24 glass p-6 transition-all duration-300 hover:bg-white/[0.07]"
            >
              <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${item.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-white/5" />

              <span className={`flex h-13 w-13 items-center justify-center rounded-2xl ${item.glow} ring-1 ring-white/10`}>
                <item.icon className={`h-6 w-6 ${item.iconColor}`} />
              </span>

              <h3 className="mt-5 text-base font-semibold leading-snug text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
