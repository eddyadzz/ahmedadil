'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { NavItem, SiteProfile } from '@/lib/types';
import { cn } from '@/lib/utils';

interface SiteHeaderProps {
  site: SiteProfile;
  navigation: NavItem[];
}

export function SiteHeader({ site, navigation }: SiteHeaderProps) {
  const pathname = usePathname();
  const isDarkRoute = pathname?.startsWith('/work/') ?? false;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          isDarkRoute
            ? scrolled
              ? 'bg-ink/95 backdrop-blur-md border-b border-ink-border text-ink-foreground'
              : 'bg-transparent border-b border-transparent text-ink-foreground'
            : scrolled
              ? 'bg-background/95 backdrop-blur-md border-b border-border/80 text-foreground'
              : 'bg-transparent border-b border-transparent text-foreground'
        )}
      >
        <div className="container-editorial flex h-16 items-center justify-between md:h-20">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group flex items-baseline gap-3"
          >
            <span className="font-display text-[1.45rem] tracking-[-0.02em] md:text-[1.65rem]">
              {site.name}
            </span>
            <span
              className={cn(
                'font-mono-meta hidden text-[10px] uppercase tracking-[0.24em] sm:inline',
                isDarkRoute ? 'text-ink-muted' : 'text-muted-foreground'
              )}
            >
              MV
            </span>
          </Link>

          <nav
            className="hidden items-center gap-9 md:flex"
            aria-label="Primary navigation"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'editorial-link pb-0.5 text-[13px] font-medium tracking-[0.02em] transition-colors',
                  isDarkRoute
                    ? 'text-ink-foreground/75 hover:text-ink-foreground'
                    : 'text-foreground/75 hover:text-foreground'
                )}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/#contact"
              className={cn(
                'group inline-flex h-9 items-center gap-2 rounded-[2px] px-4 text-[13px] font-medium transition-colors',
                isDarkRoute
                  ? 'bg-ink-foreground text-ink hover:bg-white'
                  : 'bg-ink text-ink-foreground hover:bg-primary'
              )}
            >
              Enquire
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-[2px] border transition-colors md:hidden',
              isDarkRoute
                ? 'border-ink-border bg-ink/80 text-ink-foreground hover:bg-ink-surface'
                : 'border-border bg-background/80 text-foreground hover:bg-surface'
            )}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Full-viewport dark carbon editorial mobile overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-24 text-ink-foreground grain-surface md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col border-t border-ink-border">
            {[...navigation, { label: 'Enquire', href: '/#contact' }].map(
              (item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between border-b border-ink-border py-5 transition-colors hover:text-white"
                >
                  <span className="font-display text-4xl tracking-[-0.02em]">
                    {item.label}
                  </span>
                  <span className="font-mono-meta text-xs text-ink-muted">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </Link>
              )
            )}
          </nav>

          <div className="space-y-3 border-t border-ink-border pt-6">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              {site.location} · {site.coordinates}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 font-display text-2xl text-ink-foreground"
            >
              {site.email}
              <ArrowUpRight className="h-4 w-4 text-ink-muted" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
