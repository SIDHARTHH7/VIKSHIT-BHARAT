import { motion } from 'framer-motion';
import { useOnboarding } from '@/context/OnboardingContext';

export default function StepAge() {
  const { data, update } = useOnboarding();

  return (
    <div>
      <div className="flex items-end justify-center gap-2">
        <motion.span
          key={data.age}
          initial={{ scale: 0.8, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="text-6xl font-bold tracking-tight text-gradient-brand"
        >
          {data.age}
        </motion.span>
        <span className="mb-2 text-lg text-white/40">years</span>
      </div>

      <div className="mt-8 px-2">
        <input
          type="range"
          min={18}
          max={70}
          value={data.age}
          onChange={(e) => update({ age: Number(e.target.value) })}
          className="slider-brand w-full"
        />
        <div className="mt-2 flex justify-between text-xs text-white/30">
          <span>18</span>
          <span>70</span>
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-white/40">
        Your age helps your Twin plan retirement and investment timelines.
      </p>

      <style>{`
        .slider-brand {
          -webkit-appearance: none;
          appearance: none;
          height: 6px;
          border-radius: 999px;
          background: rgba(255,255,255,0.08);
          outline: none;
        }
        .slider-brand::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          cursor: pointer;
          box-shadow: 0 0 16px rgba(99,102,241,0.6);
          border: 2px solid #fff;
        }
        .slider-brand::-moz-range-thumb {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          cursor: pointer;
          box-shadow: 0 0 16px rgba(99,102,241,0.6);
          border: 2px solid #fff;
        }
      `}</style>
    </div>
  );
}
