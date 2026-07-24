import { motion } from 'framer-motion';
import { Lock, ShieldCheck, EyeOff, Cloud } from 'lucide-react';
import { Section, Eyebrow, SectionTitle, SectionSubtitle, fadeUp, stagger } from './ui';

const ITEMS = [
  {
    icon: Lock,
    title: '256-bit Encryption',
    desc: 'Every data point is encrypted with AES-256 — at rest and in transit. The same standard used by global banks.',
    glow: 'bg-glow-cyan/10',
    iconColor: 'text-glow-cyan',
  },
  {
    icon: ShieldCheck,
    title: 'End-to-End Protection',
    desc: 'Only you can read your financial data. Not our engineers, not our partners, no one.',
    glow: 'bg-brand-500/10',
    iconColor: 'text-brand-300',
  },
  {
    icon: Cloud,
    title: 'Secure Cloud Infrastructure',
    desc: 'Hosted on ISO 27001-certified infrastructure with continuous intrusion monitoring and automated backups.',
    glow: 'bg-glow-purple/10',
    iconColor: 'text-glow-purple',
  },
  {
    icon: EyeOff,
    title: 'Privacy First Design',
    desc: 'SAHARA never sells your financial information — not to advertisers, data brokers, or anyone else. Ever.',
    glow: 'bg-emerald-500/10',
    iconColor: 'text-emerald-400',
  },
];

export default function Security() {
  return (
    <Section id="security" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
        <Eyebrow>Security & Trust</Eyebrow>
        <SectionTitle>
          Your Money.<br />
          Your Data.<br />
          <span className="text-gradient-brand">Your Control.</span>
        </SectionTitle>
        <SectionSubtitle>
          SAHARA is built on an unbreakable promise: your financial information belongs to you alone.
          We never sell it, never share it, never use it for advertising.
        </SectionSubtitle>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-24 glass p-6 transition-all duration-300 hover:bg-white/[0.07]"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-glow-cyan/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.glow} ring-1 ring-white/10`}>
                <item.icon className={`h-6 w-6 ${item.iconColor}`} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/50">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          className="mt-10 rounded-24 glass p-6 text-center"
        >
          <p className="text-sm text-white/50 sm:text-base">
            <span className="font-medium text-white/80">SAHARA will never sell your financial data.</span>{' '}
            No ads. No data brokers. No third-party sharing. This is written into our founding principles — not just our privacy policy.
          </p>
        </motion.div>
      </motion.div>
    </Section>
  );
}
