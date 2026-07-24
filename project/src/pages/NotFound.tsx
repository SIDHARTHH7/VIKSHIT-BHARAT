import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Sparkles, ArrowLeft } from 'lucide-react';
import { GlowOrbs, GlowButton } from '@/components/ui';
import PageTransition from '@/components/PageTransition';

export default function NotFound() {
  return (
    <PageTransition>
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink-900 px-5">
        <GlowOrbs />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-fade-b opacity-30" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-white/60">
            <Sparkles className="h-3.5 w-3.5 text-glow-cyan" />
            Error 404
          </div>

          <h1 className="text-7xl font-bold tracking-tight text-gradient-brand sm:text-9xl">404</h1>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            This page wandered off the map.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/50">
            Even your Financial Twin can't find this one. Let's get you back to familiar ground.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <GlowButton to="/" className="px-6 py-3">
              <Home className="h-4 w-4" />
              Back to Home
            </GlowButton>
            <Link
              to="/dashboard"
              className="group inline-flex items-center justify-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium text-white/90 transition-all hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Go to Dashboard
            </Link>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
}
