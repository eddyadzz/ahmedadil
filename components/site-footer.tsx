import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { NavItem, SiteProfile, SocialLink } from '@/lib/types';

interface SiteFooterProps {
  site: SiteProfile;
  navigation: NavItem[];
  socials: SocialLink[];
}

export function SiteFooter({ site, navigation, socials }: SiteFooterProps) {
  return (
    <footer className="border-t border-ink-border bg-ink text-ink-foreground grain-surface">
      <div className="container-editorial py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              {site.tagline}
            </p>
            <p className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.03em] text-ink-foreground">
              {site.name}
            </p>
          </div>

          <div className="flex flex-col gap-6 md:col-span-6 md:items-end">
            <nav
              className="flex flex-wrap gap-x-7 gap-y-2"
              aria-label="Footer navigation"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="editorial-link pb-0.5 text-sm text-ink-muted transition-colors hover:text-ink-foreground"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                className="editorial-link pb-0.5 text-sm text-ink-muted transition-colors hover:text-ink-foreground"
              >
                Contact
              </Link>
            </nav>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group inline-flex items-center gap-1 font-mono-meta text-[11px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink-foreground"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink-border pt-6 font-mono-meta text-[11px] uppercase tracking-[0.18em] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} · All rights reserved
          </p>
          <p>
            {site.location} · {site.coordinates}
          </p>
        </div>
      </div>
    </footer>
  );
}
