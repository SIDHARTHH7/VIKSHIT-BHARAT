import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, CreditCard, LogOut, Check, Sparkles } from 'lucide-react';
import { useOnboarding } from '@/context/OnboardingContext';
import { useNavigate } from 'react-router-dom';
import { GlowOrbs, fadeUp, stagger, Section } from '@/components/ui';
import AppNavbar from '@/components/AppNavbar';
import PageTransition from '@/components/PageTransition';

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'billing', label: 'Billing', icon: CreditCard },
];

export default function Settings() {
  const { data, update, reset } = useOnboarding();
  const navigate = useNavigate();
  const [tab, setTab] = useState('profile');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    reset();
    navigate('/');
  };

  return (
    <PageTransition>
      <div className="relative min-h-screen overflow-hidden bg-ink-900 pt-28">
        <GlowOrbs />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-fade-b opacity-20" />
        <AppNavbar />

        <Section className="pb-20">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.h1 variants={fadeUp} className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Settings
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-3 text-white/55">
              Manage your account, preferences, and Twin configuration.
            </motion.p>

            <div className="mt-10 grid gap-6 lg:grid-cols-[220px_1fr]">
              {/* Tabs */}
              <motion.div variants={fadeUp} className="flex gap-2 overflow-x-auto lg:flex-col">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={`flex shrink-0 items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                      tab === t.id ? 'glass-strong text-white' : 'glass text-white/55 hover:text-white'
                    }`}
                  >
                    <t.icon className="h-4 w-4" />
                    {t.label}
                  </button>
                ))}
                <button
                  onClick={handleReset}
                  className="flex shrink-0 items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium text-rose-300/70 transition-all hover:bg-rose-500/10 hover:text-rose-300"
                >
                  <LogOut className="h-4 w-4" />
                  Reset Twin
                </button>
              </motion.div>

              {/* Content */}
              <motion.div variants={fadeUp} className="rounded-24 glass-strong p-6">
                {tab === 'profile' && (
                  <div className="space-y-5">
                    <div>
                      <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/40">
                        Display Name
                      </label>
                      <input
                        type="text"
                        value={data.name}
                        onChange={(e) => update({ name: e.target.value })}
                        className="w-full rounded-2xl glass px-4 py-3 text-sm text-white outline-none transition-all focus:ring-2 focus:ring-brand-500/50"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/40">
                        Age
                      </label>
                      <input
                        type="number"
                        value={data.age}
                        onChange={(e) => update({ age: Number(e.target.value) })}
                        className="w-full rounded-2xl glass px-4 py-3 text-sm text-white outline-none transition-all focus:ring-2 focus:ring-brand-500/50"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/40">
                        Monthly Income
                      </label>
                      <input
                        type="number"
                        value={data.income || ''}
                        onChange={(e) => update({ income: Number(e.target.value) })}
                        className="w-full rounded-2xl glass px-4 py-3 text-sm text-white outline-none transition-all focus:ring-2 focus:ring-brand-500/50"
                      />
                    </div>
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-glow-purple px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(99,102,241,0.45)] transition-all hover:brightness-110"
                    >
                      {saved ? <Check className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                      {saved ? 'Saved' : 'Save Changes'}
                    </button>
                  </div>
                )}

                {tab === 'notifications' && (
                  <div className="space-y-4">
                    {[
                      { label: 'Money leak alerts', desc: 'Get notified when your Twin detects wasted spend.' },
                      { label: 'Goal milestones', desc: 'Celebrate when you hit a savings goal.' },
                      { label: 'Expert session reminders', desc: 'Never miss a booked session.' },
                      { label: 'Weekly Twin report', desc: 'A summary of your financial health every Sunday.' },
                    ].map((n) => (
                      <div key={n.label} className="flex items-center justify-between rounded-2xl glass px-4 py-3.5">
                        <div>
                          <div className="text-sm font-medium text-white">{n.label}</div>
                          <div className="text-xs text-white/45">{n.desc}</div>
                        </div>
                        <ToggleSwitch />
                      </div>
                    ))}
                  </div>
                )}

                {tab === 'security' && (
                  <div className="space-y-4">
                    {[
                      { label: 'Two-Factor Authentication', desc: 'Add an extra layer of security to your account.' },
                      { label: 'Biometric Login', desc: 'Use Face ID or fingerprint to sign in.' },
                      { label: 'Login alerts', desc: 'Get notified of new device logins.' },
                    ].map((n) => (
                      <div key={n.label} className="flex items-center justify-between rounded-2xl glass px-4 py-3.5">
                        <div>
                          <div className="text-sm font-medium text-white">{n.label}</div>
                          <div className="text-xs text-white/45">{n.desc}</div>
                        </div>
                        <ToggleSwitch />
                      </div>
                    ))}
                  </div>
                )}

                {tab === 'billing' && (
                  <div>
                    <div className="rounded-2xl bg-gradient-to-br from-brand-500/15 to-glow-purple/15 p-5 ring-1 ring-brand-500/30">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs uppercase tracking-wider text-brand-300">Current Plan</div>
                          <div className="mt-1 text-2xl font-bold text-white">Pro</div>
                          <div className="text-sm text-white/50">₹499/month · Renews Aug 24</div>
                        </div>
                        <button className="rounded-full glass px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-white/10">
                          Upgrade to Elite
                        </button>
                      </div>
                    </div>
                    <div className="mt-4 text-sm text-white/45">
                      Need to change your plan? Contact support anytime.
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        </Section>
      </div>
    </PageTransition>
  );
}

function ToggleSwitch() {
  const [on, setOn] = useState(true);
  return (
    <button
      onClick={() => setOn((v) => !v)}
      className={`relative h-6 w-11 rounded-full transition-colors ${on ? 'bg-gradient-to-r from-brand-500 to-glow-purple' : 'bg-white/10'}`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-md ${on ? 'right-0.5' : 'left-0.5'}`}
      />
    </button>
  );
}
