import { Sparkles, Linkedin, Twitter, Mail } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Experts', href: '#experts' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const LEGAL_LINKS = [
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Careers', href: '#' },
];

const SOCIAL = [
  { label: 'LinkedIn', icon: Linkedin, href: '#' },
  { label: 'Twitter', icon: Twitter, href: '#' },
  { label: 'Email', icon: Mail, href: 'mailto:hello@sahara.ai' },
];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 px-5 pt-14 pb-10 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Top row */}
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-glow-purple shadow-[0_4px_16px_rgba(99,102,241,0.45)]">
                <Sparkles className="h-5 w-5 text-white" strokeWidth={2.5} />
              </span>
              <span className="text-[18px] font-semibold tracking-tight text-white">
                SAH<span className="text-brand-300">ARA</span>
              </span>
            </div>
            <p className="mt-3 text-sm text-white/40 leading-relaxed">Your Financial Companion.</p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div>
              <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/30">Product</div>
              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((l) => (
                  <a key={l.label} href={l.href} className="text-sm text-white/50 transition-colors hover:text-white">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/30">Company</div>
              <div className="flex flex-col gap-2">
                {LEGAL_LINKS.map((l) => (
                  <a key={l.label} href={l.href} className="text-sm text-white/50 transition-colors hover:text-white">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/30">Connect</div>
            <div className="flex items-center gap-2.5">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full glass text-white/50 transition-all hover:bg-white/10 hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 border-t border-white/5 pt-6 text-center text-xs text-white/25">
          © {new Date().getFullYear()} SAHARA — Your Financial Companion. Built for smarter financial lives.
        </div>
      </div>
    </footer>
  );
}
