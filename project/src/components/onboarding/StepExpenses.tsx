import { motion } from 'framer-motion';
import { Home, Utensils, Car, ShoppingBag, Clapperboard, Zap, MoreHorizontal } from 'lucide-react';
import { useOnboarding, type ExpenseBreakdown } from '@/context/OnboardingContext';

const CATEGORIES = [
  { key: 'housing', label: 'Housing', icon: Home, placeholder: 'Rent, EMI...' },
  { key: 'food', label: 'Food', icon: Utensils, placeholder: 'Groceries, dining...' },
  { key: 'transport', label: 'Transport', icon: Car, placeholder: 'Fuel, cabs...' },
  { key: 'shopping', label: 'Shopping', icon: ShoppingBag, placeholder: 'Clothes, gadgets...' },
  { key: 'entertainment', label: 'Entertainment', icon: Clapperboard, placeholder: 'OTT, movies...' },
  { key: 'utilities', label: 'Utilities', icon: Zap, placeholder: 'Electricity, internet...' },
  { key: 'other', label: 'Other', icon: MoreHorizontal, placeholder: 'Everything else...' },
] as const;

export default function StepExpenses() {
  const { data, update } = useOnboarding();

  const setExpense = (key: keyof ExpenseBreakdown, value: number) => {
    update({ expenses: { ...data.expenses, [key]: value } });
  };

  const total = Object.values(data.expenses).reduce((a, b) => a + b, 0);

  return (
    <div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {CATEGORIES.map((c, i) => (
          <motion.div
            key={c.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3 rounded-2xl glass px-3.5 py-2.5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5">
              <c.icon className="h-4 w-4 text-brand-300" />
            </span>
            <div className="flex-1">
              <div className="text-xs font-medium text-white/60">{c.label}</div>
              <input
                type="number"
                min={0}
                value={data.expenses[c.key] || ''}
                onChange={(e) => setExpense(c.key, Number(e.target.value))}
                placeholder={c.placeholder}
                className="w-full bg-transparent text-sm text-white placeholder-white/25 outline-none"
              />
            </div>
            <span className="text-xs text-white/30">₹</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-4 flex items-center justify-between rounded-2xl bg-brand-500/[0.07] px-4 py-3"
      >
        <span className="text-sm text-white/50">Total monthly expenses</span>
        <span className="text-lg font-semibold text-gradient-brand">
          ₹{total.toLocaleString('en-IN')}
        </span>
      </motion.div>
    </div>
  );
}
