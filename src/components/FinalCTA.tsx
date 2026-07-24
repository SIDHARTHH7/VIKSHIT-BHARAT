import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Users } from 'lucide-react';
import { GlowOrbs, fadeUp, stagger, GlowButton } from './ui';

export default function FinalCTA() {
  return (
    <section id="create" className="relative overflow-hidden px-5 py-28 sm:px-8">
      <GlowOrbs />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-white/70">
          <Sparkles className="h-3.5 w-3.5 text-glow-cyan" />
          Your Financial Twin is waiting
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          Your Financial Future<br />
          <span className="text-gradient-brand">Deserves Better Decisions.</span>
        </motion.h2>

        <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-xl text-base text-white/55 sm:text-lg">
          Start building your Financial Twin today and experience AI combined with trusted financial expertise.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-9 flex flex-wrap justify-center gap-3">
          <GlowButton to="/create-twin" className="px-7 py-3.5 text-base">
            <Sparkles className="h-4 w-4" />
            Create My Financial Twin
            <ArrowRight className="h-4 w-4" />
          </GlowButton>
          <GlowButton to="/experts" variant="ghost" className="px-7 py-3.5 text-base">
            <Users className="h-4 w-4" />
            Explore Experts
          </GlowButton>
        </motion.div>
      </motion.div>
    </section>
  );
}
