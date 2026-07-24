import { motion } from 'framer-motion';
import { CreditCard, TrendingUp, Receipt, PiggyBank, Shield, Umbrella, TrendingDown, IndianRupee } from 'lucide-react';
import { useOnboarding } from '@/context/OnboardingContext';

const WORRIES = [
  { id: 'debt', label: 'Debt', icon: CreditCard },
  { id: 'investing', label: 'Investing', icon: TrendingUp },
  { id: 'taxes', label: 'Taxes', icon: Receipt },
  { id: 'retirement', label: 'Retirement', icon: PiggyBank },
  { id: 'saving', label: 'Saving', icon: IndianRupee },
  { id: 'emergency', label: 'Emergency Fund', icon: Shield },
  { id: 'insurance', label: 'Insurance', icon: Umbrella },
  { id: 'inflation', label: 'Inflation', icon: TrendingDown },
];

export default function StepWorries() {
  const { data, update } = useOnboarding();

  const toggle = (id: string) => {
    const has = data.worries.includes(id);
    update({
      worries: has ? data.worries.filter((w) => w !== id) : [...data.worries, id],
    });
  };

  return (
    <div>
      <p className="mb-5 text-sm text-white/45">Pick your top concerns. Your Twin will prioritize these.</p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {WORRIES.map((w, i) => {
          const active = data.worries.includes(w.id);
          return (
            <motion.button
              key={w.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggle(w.id)}
              className={`flex flex-col items-center gap-2.5 rounded-2xl p-4 transition-all ${
                active
                  ? 'glass-strong ring-1 ring-brand-500/50 bg-brand-500/10'
                  : 'glass hover:bg-white/[0.06]'
              }`}
            >
              <w.icon className={`h-7 w-7 ${active ? 'text-brand-300' : 'text-white/50'}`} />
              <span className={`text-xs font-medium ${active ? 'text-white' : 'text-white/60'}`}>
                {w.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
