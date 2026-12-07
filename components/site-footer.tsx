import Link from 'next/link';
import { Instagram, Linkedin, Twitter, Mail } from 'lucide-react';
import { navigation, site, socials } from '@/lib/content';

const iconMap = {
  instagram: Instagram,
  linkedin: Linkedin,
  x: Twitter,
  mail: Mail,
  behance: Instagram,
} as const;

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-wide py-16 md:py-20">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-4xl md:text-5xl tracking-tight">{site.name}</p>
            <p className="mt-3 max-w-sm text-sm text-ink-foreground/60">{site.tagline}</p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-ink-foreground/70 transition-colors hover:text-ink-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-ink-foreground/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-foreground/50">
            © {new Date().getFullYear()} {site.name}. {site.location}
          </p>
          <div className="flex items-center gap-5">
            {socials.map((social) => {
              const Icon = iconMap[social.icon];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={social.label}
                  className="text-ink-foreground/60 transition-colors hover:text-ink-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
