# Project memory

## Product intent & audience

- Personal brand site for Ahmed Adil (Maldives): business solutions, creative design, digital product builder.
- Positioning: "Business. Design. Technology." — helping businesses get started, get seen, get organized.
- Three pillars: Business Services (GST filing, registration, Xpat portal, admin/docs), Creative Design (logos, brand identity, football/futsal jerseys, canvas, print, vectorization), Digital Solutions (websites, SaaS, business apps, automation, AI-assisted products).
- Audience: prospective clients and collaborators; must feel like a premium creative-founder brand, not a freelancer or dev-portfolio template.

## Brand personality & voice

- Sophisticated, editorial, founder-led; confident and personal rather than corporate or generic.
- Tagline used in hero: "Helping businesses get started, get seen, and get organized."

## Visual design & UX direction

- High-end editorial / award-studio aesthetic: oversized expressive headlines, asymmetrical layouts, generous whitespace.
- Professional light theme with dark contrasting sections (e.g., dark Selected Work and contact sections).
- Subtle scroll animations via a CSS-class + global IntersectionObserver pattern (`Reveal`-style); respect reduced-motion.
- Image-led portfolio: masonry grid, hover reveals for project details; six categories (jerseys, logo/branding, canvas & print, vectorization, digital products, websites).
- Homepage section order: nav → hero (with Maldives aerial image + stats strip) → 3 service cards (distinct accent colors, hover underline) → Selected Work masonry → Ventures (list-style, live/in-dev badges: KitForge MV, Paperwork MV, Atoll Studio CMS) → About (portrait + layered atoll inset) → Process (Discover/Design/Build/Deliver) → Testimonials → Contact CTA (email-forward dark section) → minimal footer with socials.
- Avoid: generic AI-landing look, excessive gradients, repetitive rounded cards, dashboard aesthetics.
- Images: remote (Pexels) with `images.unoptimized` (no domain config needed).

## Decisions, constraints & rationale

- All content lives in `lib/content.ts` with typed interfaces in `lib/types.ts` — no hardcoded content in components, ready for future PostgreSQL/Prisma CMS. No Supabase/Firebase/backend.
- Public site first; CMS to be integrated later.
- Cleaned up unused `Reveal` component in favor of the global-observer CSS approach.
- Production build passes; `images.unoptimized` avoids Next image domain config.

## Open questions & assumptions

- Stats, testimonials, and contact details are realistic placeholders — real numbers/copy pending from user.
- Ventures (KitForge MV, Paperwork MV, Atoll Studio CMS) status labels may need verification.
- Social links and footer content need confirmation.