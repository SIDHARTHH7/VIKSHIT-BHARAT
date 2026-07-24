import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { Section, Eyebrow, SectionTitle, fadeUp, stagger } from './ui';

const ROWS = [
  { label: 'Financial Twin', artha: true, trad: false },
  { label: 'AI Life Planning', artha: true, trad: false },
  { label: 'Money Leak Detection', artha: true, trad: false },
  { label: 'Expert Network', artha: true, trad: false },
  { label: 'Tax Planning', artha: true, trad: false },
  { label: 'Insurance Guidance', artha: true, trad: false },
  { label: 'Loan Planning', artha: true, trad: false },
  { label: 'Retirement Planning', artha: true, trad: false },
  { label: 'Study Abroad Planning', artha: true, trad: false },
  { label: 'Business Finance Guidance', artha: true, trad: false },
  { label: 'Future Simulator', artha: true, trad: false },
  { label: 'Life Decision Simulator', artha: true, trad: false },
  { label: 'Behavior Coaching', artha: true, trad: false },
];

export default function WhyChoose() {
  return (
    <Section id="about" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <Eyebrow>Why Choose ArthaOS</Eyebrow>
        <SectionTitle>Everything your financial life needs. Nothing it doesn't.</SectionTitle>

        <motion.div variants={fadeUp} className="mt-12 overflow-hidden rounded-24 glass">
          {/* header */}
          <div className="grid grid-cols-3 border-b border-white/10 px-6 py-5 text-sm font-medium">
            <div className="text-white/50">Feature</div>
            <div className="text-center">
              <span className="text-gradient-brand font-semibold">ArthaOS</span>
            </div>
            <div className="text-center text-white/45">Traditional Investment Apps</div>
          </div>

          {/* rows */}
          {ROWS.map((r, i) => (
            <motion.div
              key={r.label}
              custom={i}
              variants={fadeUp}
              className={`grid grid-cols-3 items-center px-6 py-3.5 text-sm ${i % 2 ? 'bg-white/[0.015]' : ''}`}
            >
              <div className="text-white/75">{r.label}</div>
              <div className="flex justify-center">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/15">
                  <Check className="h-4 w-4 text-emerald-400" strokeWidth={3} />
                </span>
              </div>
              <div className="flex justify-center">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-500/10">
                  <X className="h-4 w-4 text-rose-400/70" strokeWidth={3} />
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
}
