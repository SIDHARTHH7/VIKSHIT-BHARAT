import { motion } from 'framer-motion';
import { Briefcase, Building2, PenTool, IndianRupee } from 'lucide-react';
import { useOnboarding } from '@/context/OnboardingContext';

const INCOME_TYPES = [
  { label: 'Salary', icon: Briefcase },
  { label: 'Business', icon: Building2 },
  { label: 'Freelance', icon: PenTool },
];

export default function StepIncome() {
  const { data, update } = useOnboarding();

  return (
    <div>
      {/* currency selector + input */}
      <div className="flex items-stretch gap-2">
        <div className="flex items-center gap-2 rounded-2xl glass px-4 text-white/70">
          <IndianRupee className="h-5 w-5 text-brand-300" />
          <span className="text-sm font-medium">INR</span>
        </div>
        <input
          type="number"
          autoFocus
          min={0}
          value={data.income || ''}
          onChange={(e) => update({ income: Number(e.target.value) })}
          placeholder="0"
          className="flex-1 rounded-2xl glass px-5 py-4 text-2xl font-semibold text-white placeholder-white/20 outline-none transition-all focus:ring-2 focus:ring-brand-500/50"
        />
        <span className="flex items-center text-sm text-white/40">/mo</span>
      </div>

      {/* income type cards */}
      <div className="mt-5">
        <p className="mb-3 text-xs uppercase tracking-wider text-white/40">Income source</p>
        <div className="grid grid-cols-3 gap-2.5">
          {INCOME_TYPES.map((t) => {
            const active = data.incomeType === t.label;
            return (
              <button
                key={t.label}
                onClick={() => update({ incomeType: t.label })}
                className={`flex flex-col items-center gap-2 rounded-2xl p-4 transition-all ${
                  active
                    ? 'glass-strong ring-1 ring-brand-500/50'
                    : 'glass hover:bg-white/[0.06]'
                }`}
              >
                <t.icon className={`h-6 w-6 ${active ? 'text-brand-300' : 'text-white/50'}`} />
                <span className={`text-xs font-medium ${active ? 'text-white' : 'text-white/60'}`}>
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* examples side card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-5 rounded-2xl bg-brand-500/[0.07] px-4 py-3.5 text-sm text-white/50"
      >
        <span className="font-medium text-brand-300">Tip:</span> Include all regular income — salary,
        side hustle, freelance. Skip one-time bonuses.
      </motion.div>
    </div>
  );
}
