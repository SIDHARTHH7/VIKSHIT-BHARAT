import { motion } from 'framer-motion';
import { useOnboarding } from '@/context/OnboardingContext';

export default function StepName() {
  const { data, update } = useOnboarding();

  return (
    <div>
      <input
        type="text"
        autoFocus
        value={data.name}
        onChange={(e) => update({ name: e.target.value })}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && data.name.trim()) {
            (document.activeElement as HTMLElement)?.blur();
          }
        }}
        placeholder="e.g. Aarav, Priya, Rohan..."
        className="w-full rounded-2xl glass px-5 py-4 text-lg text-white placeholder-white/30 outline-none transition-all focus:ring-2 focus:ring-brand-500/50"
      />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-sm text-white/40"
      >
        Don't worry — you can change this later. We just need something to call you by.
      </motion.p>
    </div>
  );
}
