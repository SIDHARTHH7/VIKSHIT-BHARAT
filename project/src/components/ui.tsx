import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export function Section({
  id,
  children,
  className = '',
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative px-5 sm:px-8 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <motion.div
      variants={fadeUp}
      className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-brand-200"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-glow-cyan shadow-[0_0_8px_#22d3ee]" />
      {children}
    </motion.div>
  );
}

export function SectionTitle({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.h2
      variants={fadeUp}
      className={`text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl ${className}`}
    >
      {children}
    </motion.h2>
  );
}

export function SectionSubtitle({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.p
      variants={fadeUp}
      className={`mt-5 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg ${className}`}
    >
      {children}
    </motion.p>
  );
}

export function GlowButton({
  children,
  href,
  to,
  variant = 'primary',
  className = '',
  onClick,
}: {
  children: ReactNode;
  href?: string;
  to?: string;
  variant?: 'primary' | 'ghost';
  className?: string;
  onClick?: () => void;
}) {
  const inner = (
    <>
      {variant === 'primary' && (
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  const baseClass =
    variant === 'ghost'
      ? `group inline-flex items-center justify-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium text-white/90 transition-all hover:bg-white/10 hover:text-white ${className}`
      : `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 to-glow-purple px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(99,102,241,0.45)] transition-all hover:shadow-[0_8px_40px_rgba(139,92,246,0.6)] hover:brightness-110 ${className}`;

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={baseClass}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href ?? '#'} onClick={onClick} className={baseClass}>
      {inner}
    </a>
  );
}

export function GlowOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-32 top-10 h-[28rem] w-[28rem] animate-blob rounded-full bg-brand-600/20 blur-[120px]" />
      <div className="absolute right-0 top-1/3 h-[32rem] w-[32rem] animate-blob rounded-full bg-glow-purple/20 blur-[130px]" style={{ animationDelay: '4s' }} />
      <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] animate-blob rounded-full bg-glow-blue/15 blur-[120px]" style={{ animationDelay: '8s' }} />
    </div>
  );
}
