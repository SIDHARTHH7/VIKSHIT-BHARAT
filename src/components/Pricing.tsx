import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, Sparkles, Crown } from 'lucide-react';
import { Section, Eyebrow, SectionTitle, fadeUp, stagger, GlowButton } from './ui';

const PLANS = [
  {
    key: 'starter',
    name: 'Starter',
    price: '₹0',
    period: '',
    features: [
      'Financial Health Score',
      'Basic AI Guidance',
      'Goal Tracking',
      'Learning Resources',
    ],
    cta: 'Get Started Free',
    popular: false,
    badge: null,
  },
  {
    key: 'explorer',
    name: 'Explorer',
    price: '₹499',
    period: '/month',
    features: [
      'Unlimited AI Financial Twin',
      'Future Simulator',
      'Money Leak Detection',
      'Goal Planning',
      'Life Decision Simulator',
      'Priority AI',
    ],
    cta: 'Start Explorer',
    popular: true,
    badge: 'Most Popular',
  },
  {
    key: 'navigator',
    name: 'Navigator',
    price: '₹999',
    period: '/month',
    features: [
      'Everything in Explorer',
      'Unlimited Expert Sessions',
      'Priority Financial Planning',
      'Personalized Roadmaps',
      'Dedicated Support',
    ],
    cta: 'Go Navigator',
    popular: false,
    badge: 'Premium',
  },
];

export default function Pricing() {
  return (
    <Section id="pricing" className="py-24">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <Eyebrow>Pricing</Eyebrow>
        <SectionTitle>Start free. Upgrade when your Twin changes your life.</SectionTitle>

        <div className="mt-14 grid items-start gap-5 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.key}
              custom={i}
              variants={fadeUp}
              className={`relative flex flex-col overflow-hidden rounded-24 p-6 ${
                plan.popular
                  ? 'glass-strong ring-1 ring-brand-500/40 lg:scale-[1.04]'
                  : 'glass'
              }`}
            >
              {plan.popular && (
                <div className="absolute -inset-px -z-10 rounded-24 bg-gradient-to-b from-brand-500/30 to-glow-purple/20 blur-md" />
              )}

              {plan.badge && (
                <div className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-500 to-glow-purple px-3 py-1 text-[11px] font-semibold text-white">
                  {plan.key === 'navigator' ? <Crown className="h-3 w-3" /> : <Sparkles className="h-3 w-3" />}
                  {plan.badge}
                </div>
              )}

              <div className="text-sm font-semibold uppercase tracking-wider text-white/60">{plan.name}</div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-white">{plan.price}</span>
                {plan.period && <span className="text-sm text-white/40">{plan.period}</span>}
              </div>

              <div className="mt-6 h-px bg-white/10" />

              <ul className="mt-5 flex-1 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
                      <Check className="h-3 w-3 text-emerald-400" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                {plan.popular ? (
                  <GlowButton to="/create-twin" className="w-full">{plan.cta}</GlowButton>
                ) : (
                  <Link
                    to="/create-twin"
                    className="flex w-full items-center justify-center rounded-full glass px-6 py-3 text-sm font-medium text-white/85 transition-all hover:bg-white/10 hover:text-white"
                  >
                    {plan.cta}
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
