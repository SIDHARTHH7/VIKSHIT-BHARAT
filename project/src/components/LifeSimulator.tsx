import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Car, Bot, User, ArrowRight, TrendingUp, Clock, Wallet, Target } from 'lucide-react';
import { Section, Eyebrow, SectionTitle, SectionSubtitle, fadeUp, stagger } from './ui';

type Scenario = {
  id: string;
  prompt: string;
  icon: typeof GraduationCap;
  response: { icon: typeof TrendingUp; text: string; tone: string }[];
};

const SCENARIOS: Scenario[] = [
  {
    id: 'germany',
    prompt: 'I want to study in Germany.',
    icon: GraduationCap,
    response: [
      { icon: TrendingUp, text: 'Increase SIP by ₹7,500', tone: 'text-brand-300' },
      { icon: Car, text: 'Delay Car Purchase', tone: 'text-amber-300' },
      { icon: Wallet, text: 'Emergency Fund ₹3L', tone: 'text-emerald-300' },
      { icon: Target, text: 'Goal Completion — 4.8 Years', tone: 'text-glow-cyan' },
    ],
  },
  {
    id: 'bmw',
    prompt: 'I want to buy a BMW.',
    icon: Car,
    response: [
      { icon: Clock, text: 'Retirement pushed back 2.4 years', tone: 'text-rose-300' },
      { icon: TrendingUp, text: 'Loan EMI ₹42,000/mo', tone: 'text-amber-300' },
      { icon: Target, text: 'Reduce travel goal by 30%', tone: 'text-brand-300' },
      { icon: Wallet, text: 'Down-payment needed: ₹8L', tone: 'text-emerald-300' },
    ],
  },
];

export default function LifeSimulator() {
  const [active, setActive] = useState(0);
  const scenario = SCENARIOS[active];

  return (
    <Section id="simulator" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
        <Eyebrow>Life Decision Simulator</Eyebrow>
        <SectionTitle>Ask. Your Twin recalculates your future instantly.</SectionTitle>
        <SectionSubtitle>
          Describe any life decision — buying a car, studying abroad, starting a business. Your
          Financial Twin simulates the impact across every goal and shows you the trade-offs.
        </SectionSubtitle>

        <div className="mt-12 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          {/* scenario picker */}
          <div className="flex flex-col gap-3">
            {SCENARIOS.map((s, i) => (
              <motion.button
                key={s.id}
                custom={i}
                variants={fadeUp}
                onClick={() => setActive(i)}
                className={`group flex items-center gap-4 rounded-24 p-5 text-left transition-all ${
                  active === i ? 'glass-strong ring-1 ring-brand-500/40' : 'glass hover:bg-white/[0.06]'
                }`}
              >
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${active === i ? 'bg-gradient-to-br from-brand-500 to-glow-purple' : 'bg-white/5'}`}>
                  <s.icon className="h-6 w-6 text-white" />
                </span>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-white/40">Example</div>
                  <div className="text-base font-medium text-white">{s.prompt}</div>
                </div>
                <ArrowRight className={`ml-auto h-5 w-5 transition-transform ${active === i ? 'text-brand-300 translate-x-1' : 'text-white/20'}`} />
              </motion.button>
            ))}
          </div>

          {/* chat interface */}
          <motion.div variants={fadeUp} className="relative overflow-hidden rounded-24 glass-strong p-5 sm:p-6">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-600/20 blur-3xl" />
            <div className="relative space-y-4">
              {/* user msg */}
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5">
                  <User className="h-4 w-4 text-white/70" />
                </span>
                <div className="rounded-2xl rounded-tl-sm bg-white/5 px-4 py-3 text-sm text-white/85">
                  {scenario.prompt}
                </div>
              </div>

              {/* AI response */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={scenario.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4 }}
                  className="flex items-start gap-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-glow-purple">
                    <Bot className="h-4 w-4 text-white" />
                  </span>
                  <div className="flex-1 space-y-2">
                    <div className="rounded-2xl rounded-tl-sm bg-brand-500/10 px-4 py-3 text-sm text-white/85">
                      Here's the impact on your financial life:
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {scenario.response.map((r, i) => (
                        <motion.div
                          key={r.text}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.1 + i * 0.1 }}
                          className="flex items-center gap-2.5 rounded-xl glass px-3 py-2.5"
                        >
                          <r.icon className={`h-4 w-4 ${r.tone}`} />
                          <span className="text-xs font-medium text-white/80">{r.text}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
}
