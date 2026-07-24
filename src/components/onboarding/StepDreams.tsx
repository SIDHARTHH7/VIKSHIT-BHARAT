import { motion } from 'framer-motion';
import { useOnboarding } from '@/context/OnboardingContext';

const DREAMS = [
  { id: 'house', emoji: '🏡', label: 'Buy House' },
  { id: 'travel', emoji: '✈️', label: 'Travel' },
  { id: 'study', emoji: '🎓', label: 'Study Abroad' },
  { id: 'car', emoji: '🚗', label: 'Dream Car' },
  { id: 'marriage', emoji: '💍', label: 'Marriage' },
  { id: 'family', emoji: '👶', label: 'Family' },
  { id: 'freedom', emoji: '💰', label: 'Financial Freedom' },
  { id: 'retire', emoji: '🏖️', label: 'Early Retirement' },
];

export default function StepDreams() {
  const { data, update } = useOnboarding();

  const toggle = (id: string) => {
    const has = data.dreams.includes(id);
    update({
      dreams: has ? data.dreams.filter((d) => d !== id) : [...data.dreams, id],
    });
  };

  return (
    <div>
      <p className="mb-5 text-sm text-white/45">Select all that apply. You can change these later.</p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {DREAMS.map((d, i) => {
          const active = data.dreams.includes(d.id);
          return (
            <motion.button
              key={d.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggle(d.id)}
              className={`relative flex flex-col items-center gap-2 rounded-2xl p-4 transition-all ${
                active
                  ? 'glass-strong ring-1 ring-brand-500/50 bg-brand-500/10'
                  : 'glass hover:bg-white/[0.06]'
              }`}
            >
              {active && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute right-2 top-2 h-5 w-5 rounded-full bg-gradient-to-br from-brand-500 to-glow-purple"
                />
              )}
              <span className="text-3xl">{d.emoji}</span>
              <span className={`text-xs font-medium ${active ? 'text-white' : 'text-white/60'}`}>
                {d.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
