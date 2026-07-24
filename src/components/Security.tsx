import { motion } from 'framer-motion';
import { Lock, ShieldCheck, EyeOff, BadgeIndianRupee } from 'lucide-react';
import { Section, Eyebrow, SectionTitle, SectionSubtitle, fadeUp, stagger } from './ui';

const ITEMS = [
  { icon: Lock, title: 'Bank-Level Encryption', desc: '256-bit AES encryption protects every data point, at rest and in transit.' },
  { icon: ShieldCheck, title: 'End-to-End Encryption', desc: 'Only you can read your financial data. Not even our engineers.' },
  { icon: EyeOff, title: 'Privacy First', desc: 'We never sell your data. No ads, no tracking, no data brokers.' },
  { icon: BadgeIndianRupee, title: 'No Hidden Charges', desc: 'Transparent pricing. You see every fee before you pay it.' },
];

export default function Security() {
  return (
    <Section id="security" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
        <Eyebrow>Security & Trust</Eyebrow>
        <SectionTitle>Your financial life is yours. We just help you run it.</SectionTitle>
        <SectionSubtitle>
          Built with the same security standards as the banks you already trust — and a privacy
          promise they won't make.
        </SectionSubtitle>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, i) => (
            <motion.div key={item.title} custom={i} variants={fadeUp} className="relative overflow-hidden rounded-24 glass p-6">
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-glow-cyan/10 blur-2xl" />
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glow-cyan/10 text-glow-cyan">
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/50">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
