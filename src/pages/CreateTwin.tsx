import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { useOnboarding } from '@/context/OnboardingContext';
import { GlowOrbs } from '@/components/ui';
import StepName from '@/components/onboarding/StepName';
import StepAge from '@/components/onboarding/StepAge';
import StepIncome from '@/components/onboarding/StepIncome';
import StepExpenses from '@/components/onboarding/StepExpenses';
import StepDreams from '@/components/onboarding/StepDreams';
import StepWorries from '@/components/onboarding/StepWorries';
import TwinCreation from '@/components/onboarding/TwinCreation';

const TOTAL_STEPS = 6;

export default function CreateTwin() {
  const navigate = useNavigate();
  const { data } = useOnboarding();
  const [step, setStep] = useState(0);
  const [showCreation, setShowCreation] = useState(false);

  const canProceed = () => {
    switch (step) {
      case 0: return data.name.trim().length > 0;
      case 1: return data.age > 0;
      case 2: return data.income >= 0;
      case 3: return true;
      case 4: return data.dreams.length > 0;
      case 5: return data.worries.length > 0;
      default: return false;
    }
  };

  const next = () => {
    if (step < TOTAL_STEPS - 1) {
      setStep((s) => s + 1);
    } else {
      setShowCreation(true);
    }
  };

  const back = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const steps = [
    { component: <StepName />, title: "What should we call you?" },
    { component: <StepAge />, title: "How old are you?" },
    { component: <StepIncome />, title: "What's your monthly income?" },
    { component: <StepExpenses />, title: "What are your monthly expenses?" },
    { component: <StepDreams />, title: "Choose your dreams." },
    { component: <StepWorries />, title: "What worries you most?" },
  ];

  if (showCreation) {
    return <TwinCreation onDone={() => navigate('/dashboard')} />;
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink-900 px-5 py-12">
      <GlowOrbs />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-fade-b opacity-30" />

      {/* Top bar — back to home */}
      <button
        onClick={() => navigate('/')}
        className="absolute left-5 top-5 flex items-center gap-1.5 text-sm text-white/40 transition-colors hover:text-white sm:left-8 sm:top-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      {/* Center card */}
      <div className="relative w-full max-w-xl">
        {/* AI assistant avatar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-col items-center"
        >
          <div className="relative">
            <div className="absolute -inset-3 -z-10 rounded-full bg-gradient-to-br from-brand-500/40 to-glow-purple/40 blur-xl" />
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-glow-purple shadow-[0_8px_30px_rgba(99,102,241,0.5)]">
              <Sparkles className="h-7 w-7 text-white" />
            </div>
          </div>
          <h1 className="mt-5 text-center text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Let's Build Your <span className="text-gradient-brand">Artha Twin™</span>
          </h1>
          <p className="mt-2.5 max-w-md text-center text-sm leading-relaxed text-white/50">
            This takes less than two minutes. Your AI will understand your finances and create your
            personalized financial operating system.
          </p>
        </motion.div>

        {/* Progress indicator */}
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between text-xs text-white/40">
            <span>Step {step + 1} of {TOTAL_STEPS}</span>
            <span>{Math.round(((step + 1) / TOTAL_STEPS) * 100)}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-glow-purple"
              initial={{ width: 0 }}
              animate={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-24 glass-strong p-6 sm:p-8"
          >
            <h2 className="mb-6 text-xl font-semibold text-white sm:text-2xl">
              {steps[step].title}
            </h2>
            {steps[step].component}
          </motion.div>
        </AnimatePresence>

        {/* Nav buttons */}
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={back}
            disabled={step === 0}
            className="flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm text-white/50 transition-all hover:text-white disabled:opacity-30 disabled:hover:text-white/50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <button
            onClick={next}
            disabled={!canProceed()}
            className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 to-glow-purple px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(99,102,241,0.45)] transition-all hover:shadow-[0_8px_40px_rgba(139,92,246,0.6)] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative z-10 flex items-center gap-2">
              {step === TOTAL_STEPS - 1 ? (
                <>
                  <Check className="h-4 w-4" />
                  Build My Twin
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
