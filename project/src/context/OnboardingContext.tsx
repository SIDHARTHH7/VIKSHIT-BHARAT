import { createContext, useContext, useState, type ReactNode } from 'react';

export type ExpenseBreakdown = {
  housing: number;
  food: number;
  transport: number;
  shopping: number;
  entertainment: number;
  utilities: number;
  other: number;
};

export type OnboardingData = {
  name: string;
  age: number;
  income: number;
  incomeType: string;
  expenses: ExpenseBreakdown;
  dreams: string[];
  worries: string[];
};

const DEFAULT_DATA: OnboardingData = {
  name: '',
  age: 25,
  income: 0,
  incomeType: 'Salary',
  expenses: {
    housing: 0,
    food: 0,
    transport: 0,
    shopping: 0,
    entertainment: 0,
    utilities: 0,
    other: 0,
  },
  dreams: [],
  worries: [],
};

type OnboardingContextType = {
  data: OnboardingData;
  update: (patch: Partial<OnboardingData>) => void;
  reset: () => void;
};

const OnboardingContext = createContext<OnboardingContextType | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<OnboardingData>(DEFAULT_DATA);

  const update = (patch: Partial<OnboardingData>) => setData((prev) => ({ ...prev, ...patch }));
  const reset = () => setData(DEFAULT_DATA);

  return (
    <OnboardingContext.Provider value={{ data, update, reset }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error('useOnboarding must be used within OnboardingProvider');
  return ctx;
}
