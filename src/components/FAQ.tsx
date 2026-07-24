import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Section, Eyebrow, SectionTitle, fadeUp, stagger } from './ui';

const FAQS: { q: string; a: string }[] = [
  {
    q: 'How is SAHARA different from investment apps?',
    a: 'Investment apps help you invest money. SAHARA is a complete Financial Operating System. It models your entire financial life, detects inefficiencies, simulates life decisions, connects you to verified experts, and builds a personalised roadmap toward financial freedom.',
  },
  {
    q: 'Can I only use the AI?',
    a: 'Absolutely. The AI Financial Twin works independently and handles everything from daily tracking to long-term goal simulation. You only engage a human expert when you want a second opinion on a major decision like buying a home, planning retirement, or structuring a business.',
  },
  {
    q: 'Can I speak with real experts?',
    a: 'Yes. Every expert in the SAHARA Expert Circle has passed strict credential verification and background checks. You can book one-on-one sessions with Financial Planners, Tax Experts, Investment Strategists, Insurance Advisors, and more directly inside the platform.',
  },
  {
    q: 'Is my financial data secure?',
    a: 'Your data is encrypted with 256-bit AES encryption at rest and in transit. Only you can read your financial data. SAHARA never sells your data, never shows ads, and never shares your information with third parties. You can export or permanently delete your data at any time.',
  },
  {
    q: 'How much does SAHARA cost?',
    a: 'SAHARA Starter is free forever with core tools including Financial Health Score, Goal Tracking, and basic AI guidance. Explorer at Rs 499 per month unlocks the full AI Financial Twin, Future Simulator, and Money Leak Detection. Navigator at Rs 999 per month adds unlimited expert sessions and personalised financial roadmaps.',
  },
  {
    q: 'Can beginners use SAHARA?',
    a: 'SAHARA is designed for everyone from first-time earners to seasoned investors. The AI speaks plain language, explains every recommendation in simple terms, and meets you wherever you are on your financial journey. No prior knowledge required.',
  },
];

function FAQItem({ item, index }: { item: { q: string; a: string }; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      className={`overflow-hidden rounded-2xl transition-all duration-300 ${open ? 'glass-strong' : 'glass hover:bg-white/[0.05]'}`}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-sm font-medium text-white sm:text-base">{item.q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
            open ? 'bg-brand-500/20 text-brand-300' : 'bg-white/5 text-white/50'
          }`}
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-6 pb-6 text-sm leading-relaxed text-white/55">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <Section id="faq" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
        <Eyebrow>FAQ</Eyebrow>
        <SectionTitle>Questions, answered.</SectionTitle>

        <div className="mt-12 max-w-3xl space-y-3">
          {FAQS.map((item, i) => (
            <FAQItem key={item.q} item={item} index={i} />
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
