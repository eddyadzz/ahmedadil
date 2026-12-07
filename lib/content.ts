import type {
  SiteProfile,
  ServicePillar,
  PortfolioProject,
  PortfolioCategorySlug,
  Venture,
  Testimonial,
  ProcessStage,
  NavItem,
  SocialLink,
} from './types';

export const siteProfile: SiteProfile = {
  name: 'Ahmed Adil',
  monogram: 'AA',
  role: 'Business Solutions, Creative Design & Digital Products',
  tagline: 'Business. Design. Technology.',
  headlineLead: 'Helping businesses get started,',
  headlineItalic: 'get seen,',
  headlineEnd: 'and get organized.',
  location: 'Malé, Maldives',
  coordinates: '4.1755° N, 73.5093° E',
  availability: 'Available for select projects',
  email: 'hello@ahmedadil.me',
  whatsappDisplay: '+960 7XX XXXX',
  whatsappHref: 'https://wa.me/9607000000',
  intro:
    'Maldives-based business solutions professional, creative designer and digital product builder. One considered partner for registrations and filings, brand craft, and practical software.',
  portraitImage:
    'https://images.pexels.com/photos/34114598/pexels-photo-34114598.jpeg?auto=compress&cs=tinysrgb&w=960',
  aboutLead:
    'My work sits at the intersection of compliance, craft, and software — built for founders who want things done properly without managing three separate agencies.',
  aboutParagraphs: [
    'Over the years I have guided Maldivian businesses through registrations, quarterly GST returns and Xpat administration, designed match-day kits and visual identities that teams wear with pride, and built focused digital tools that replace fragile spreadsheets.',
    'The disciplines look different on paper, yet they share the same standard: clarity, precision, and follow-through. Whether preparing a MIRA submission, redrawing a legacy crest node-by-node, or shipping a web application, every detail is treated with care.',
  ],
  aboutFacts: [
    { label: 'Base', value: 'Malé, Maldives' },
    { label: 'Scope', value: 'Maldives & remote worldwide' },
    { label: 'Practices', value: 'Business · Design · Technology' },
    { label: 'Status', value: 'Open for Q2 engagements' },
  ],
};

export const navigation: NavItem[] = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Ventures', href: '/#ventures' },
  { label: 'About', href: '/#about' },
];

export const socials: SocialLink[] = [
  { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { label: 'X', href: 'https://x.com', icon: 'x' },
  { label: 'Email', href: 'mailto:hello@ahmedadil.me', icon: 'mail' },
];

export const services: ServicePillar[] = [
  {
    id: 'svc-business',
    slug: 'business-services',
    index: '01',
    title: 'Business Services',
    shortTitle: 'Business',
    tagline: 'Get started & stay compliant',
    description:
      'Dependable operational and regulatory support for Maldivian founders, traders, and growing companies — keeping registrations, filings, and documentation clean and on schedule.',
    offerings: [
      'GST filing & quarterly MIRA return preparation',
      'Business name & company registration support',
      'Xpat portal administration & quota workflows',
      'Ongoing administrative & compliance support',
      'Official letters, proposals & business documentation',
    ],
    typicalTimeline: 'Retainer or per-filing turnaround',
    idealFor: 'New ventures, SMEs, guest houses & trading companies',
    deliverableNote: 'Structured checklists, timely filings, and organized archives.',
  },
  {
    id: 'svc-design',
    slug: 'creative-design',
    index: '02',
    title: 'Creative Design',
    shortTitle: 'Design',
    tagline: 'Get seen & remembered',
    description:
      'Distinctive visual identities, custom sportswear, and print-ready artwork crafted with editorial discipline — built to hold up equally well on fabric, signage, and screens.',
    offerings: [
      'Logo design & complete brand identity systems',
      'Custom football & futsal jersey artwork (print-ready)',
      'Fine-art canvas design & large-format print graphics',
      'Precision vectorization & legacy artwork recreation',
      'Packaging, menus, signage & visual collateral',
    ],
    typicalTimeline: '5 days to 3 weeks depending on scope',
    idealFor: 'Clubs, cafés, hospitality brands & local businesses',
    deliverableNote: 'Master vector files, production proofs, and usage specs.',
  },
  {
    id: 'svc-digital',
    slug: 'digital-solutions',
    index: '03',
    title: 'Digital Solutions',
    shortTitle: 'Technology',
    tagline: 'Get organized & scale cleanly',
    description:
      'Fast editorial websites, custom business software, and AI-assisted internal tools tailored to how your team actually operates — without bloated templates or unnecessary complexity.',
    offerings: [
      'High-craft websites & brand portfolios',
      'Custom SaaS platforms & internal business apps',
      'Workflow automation & reporting pipelines',
      'AI-assisted product prototyping & development',
      'Custom CMS architecture & system integrations',
    ],
    typicalTimeline: '2 to 8 weeks from specification to launch',
    idealFor: 'Founders replacing spreadsheets or launching digital products',
    deliverableNote: 'Clean TypeScript/Next.js codebases built for long-term ownership.',
  },
];

export const portfolioCategories: {
  slug: 'all' | PortfolioCategorySlug;
  label: string;
}[] = [
  { slug: 'all', label: 'All Work' },
  { slug: 'jerseys', label: 'Custom Jerseys' },
  { slug: 'logos', label: 'Logo & Branding' },
  { slug: 'canvas', label: 'Canvas & Print' },
  { slug: 'vectorization', label: 'Vectorization' },
  { slug: 'digital-products', label: 'Digital Products' },
  { slug: 'websites', label: 'Websites & Systems' },
];

export const projects: PortfolioProject[] = [
  {
    id: 'prj-01',
    slug: 'island-futsal-kit-series',
    title: 'Hulhumalé Futsal Kit Series',
    category: 'Custom Jerseys',
    categorySlug: 'jerseys',
    year: '2025',
    client: 'Hulhumalé Futsal Club',
    summary:
      'Three-kit tournament capsule combining fine atoll contour linework with sharp custom squad typography.',
    narrative:
      'Designed as a cohesive match-day wardrobe across home, away, and goalkeeper editions. Each pattern was engineered to sublimate cleanly across breathable mesh seams, paired with bespoke club crest embroidery specs and custom player numbering.',
    deliverables: ['Home, Away & Third Kits', 'Sublimation Tech Packs', 'Custom Squad Numerals'],
    aspect: 'tall',
    featured: true,
    presentation: {
      type: 'jersey',
      data: {
        colorways: [
          {
            name: 'Obsidian Home',
            body: '#141718',
            accent: '#2B6E75',
            trim: '#E8E3D8',
            ink: '#F2EFE9',
            pattern: 'topographic',
            number: '10',
            club: 'HFC · 25',
          },
          {
            name: 'Limestone Away',
            body: '#EAE6DC',
            accent: '#1C5A62',
            trim: '#141718',
            ink: '#141718',
            pattern: 'diagonal',
            number: '07',
            club: 'HFC · 25',
          },
          {
            name: 'Deep Lagoon Third',
            body: '#163B40',
            accent: '#D5C7AD',
            trim: '#F4F1EA',
            ink: '#F4F1EA',
            pattern: 'chevron',
            number: '01',
            club: 'HFC · 25',
          },
        ],
      },
    },
  },
  {
    id: 'prj-02',
    slug: 'rehanbahi-cafe-identity',
    title: 'Rehanbahi Café Identity',
    category: 'Logo & Branding',
    categorySlug: 'logos',
    year: '2025',
    client: 'Rehanbahi Café, Malé',
    summary:
      'Complete identity — bespoke monogram, tactile menu system, cup packaging and exterior signage.',
    narrative:
      'A neighbourhood coffee house seeking a calmer, timeless presence on a crowded street. Built around a high-contrast serif monogram, warm travertine paper stocks, and restrained one-color stamping that keeps printing economical while elevating every touchpoint.',
    deliverables: ['Primary Monogram & Wordmark', 'Packaging & Cup System', 'Signage & Menu Layout'],
    aspect: 'landscape',
    featured: true,
    presentation: {
      type: 'logo',
      data: {
        monogram: 'R',
        wordmark: 'REHANBAHI',
        submark: 'ROASTERY & KITCHEN · MALÉ',
        bg: '#ECE7DC',
        fg: '#1A1917',
        accent: '#7A5438',
        palette: ['#ECE7DC', '#1A1917', '#7A5438', '#C6B9A5'],
        typefaceNote: 'Custom Serif Lockup + Mono Spec',
      },
    },
  },
  {
    id: 'prj-03',
    slug: 'legacy-crest-vectorization',
    title: 'Malé Traders Heritage Vectorization',
    category: 'Vectorization',
    categorySlug: 'vectorization',
    year: '2024',
    client: 'Malé Traders Co-op',
    summary:
      'Rebuilt a worn 1994 paper-stamped emblem into a razor-sharp, infinitely scalable master vector suite.',
    narrative:
      'The co-operative only had a faded photocopy of their original 1994 seal. Every curve, symmetry axis, and geometric proportion was reconstructed by hand in vector paths — preserving heritage character while making it usable from 16px favicons to 4-meter storefront signage.',
    deliverables: ['Hand-Traced Vector Master', 'Monochrome & Foil Variants', 'Print & Digital Export Kit'],
    aspect: 'landscape',
    featured: true,
    presentation: {
      type: 'vectorization',
      data: {
        originalYear: '1994 Raster Scan',
        sourceLabel: 'BEFORE · 72 DPI SCAN',
        rebuiltLabel: 'AFTER · BEZIER VECTOR',
        brandTitle: 'MALÉ TRADERS',
        brandSubtitle: 'EST. 1994 · CO-OPERATIVE',
        anchorCount: '148 clean nodes · 0.01mm symmetry',
      },
    },
  },
  {
    id: 'prj-04',
    slug: 'atoll-contour-canvas-series',
    title: 'Atoll Contour Canvas Series',
    category: 'Canvas & Print',
    categorySlug: 'canvas',
    year: '2024',
    client: 'Private Hospitality Commission',
    summary:
      'Six-piece gallery canvas collection translating aerial Maldivian reef bathymetry into calm minimalist print.',
    narrative:
      'Commissioned for a boutique guest lounge in the Maldives. Each composition abstracts shallow reef shelves and deep channels into layered mineral tones printed on museum-grade 380gsm cotton canvas and float-mounted in pale oak.',
    deliverables: ['6 Large-Format Canvases', 'Color-Calibrated Print Files', 'Framing & Wall Spec'],
    aspect: 'tall',
    featured: true,
    presentation: {
      type: 'canvas',
      data: {
        dimensions: '90 × 120 CM',
        medium: 'ARCHIVAL COTTON · OAK FLOAT FRAME',
        edition: 'EDITION 01 / 06',
        wallBg: '#E6E1D7',
        palette: ['#132E35', '#235963', '#6E9A9D', '#D9CEB8'],
      },
    },
  },
  {
    id: 'prj-05',
    slug: 'xpat-portal-companion',
    title: 'Xpat Portal Companion',
    category: 'Digital Products',
    categorySlug: 'digital-products',
    year: '2025',
    client: 'Internal Product Venture',
    summary:
      'Guided operational workspace simplifying Maldives expatriate quota tracking, permit renewals, and document checklists.',
    narrative:
      'Managing expatriate documentation across multiple businesses often leads to missed renewals and scattered PDFs. Built a focused, low-noise companion tool that tracks expiry windows, validates document packs before submission, and generates clean status briefs.',
    deliverables: ['Product UX & Interface', 'Expiry & Quota Engine', 'Document Checklist Flows'],
    aspect: 'wide',
    featured: true,
    presentation: {
      type: 'digital',
      data: {
        appName: 'Xpat Companion',
        urlBar: 'app.paperwork.mv/xpat',
        mode: 'portal',
        accent: '#1D5B63',
        summaryMetric: '98.4% On-Time Renewals',
        rows: [
          { label: 'Work Permit Renewal · WP-4092', meta: 'Due in 14 days · Quota Verified', status: 'Ready' },
          { label: 'Insurance & Medical Pack', meta: '3 of 3 documents validated', status: 'Verified' },
          { label: 'Site Quota Allocation Review', meta: 'Malé Commercial Site #02', status: 'In Review' },
        ],
      },
    },
  },
  {
    id: 'prj-06',
    slug: 'trade-operations-platform',
    title: 'Trade Operations Platform',
    category: 'Websites & Systems',
    categorySlug: 'websites',
    year: '2024',
    client: 'Island Logistics & Supply',
    summary:
      'Custom web application unifying cargo manifests, inter-atoll bookings, and client invoicing in one system.',
    narrative:
      'Replaced a fragile chain of WhatsApp threads and spreadsheets with a single fast web system. Dispatchers schedule dhoni cargo slots in seconds while clients receive automatic manifest confirmations and clean monthly statements.',
    deliverables: ['Full-Stack Web System', 'Manifest & Invoice PDF Engine', 'Role-Based Staff Access'],
    aspect: 'landscape',
    presentation: {
      type: 'digital',
      data: {
        appName: 'Atoll Freight OS',
        urlBar: 'ops.islandlogistics.mv',
        mode: 'operations',
        accent: '#2D6A4F',
        summaryMetric: '420+ Monthly Dispatches',
        rows: [
          { label: 'Manifest #MV-884 · Baa Atoll Route', meta: '18 consignments · Vessel Scheduled', status: 'Active' },
          { label: 'GST Statement Export · Q1', meta: 'Auto-reconciled with MIRA codes', status: 'Exported' },
          { label: 'Client Portal · Resort Supply', meta: 'Live delivery confirmation', status: 'Synced' },
        ],
      },
    },
  },
  {
    id: 'prj-07',
    slug: 'addu-community-cup-jersey',
    title: 'Addu Community Cup Jersey',
    category: 'Custom Jerseys',
    categorySlug: 'jerseys',
    year: '2024',
    client: 'Addu City XI',
    summary:
      'Match-day tournament jersey featuring architectural diagonal striping and clean sponsor lockup hierarchy.',
    narrative:
      'Delivered from initial brief to final print-ready vector separation in five days. Focused on high legibility under stadium floodlights and durable collar geometry.',
    deliverables: ['Tournament Kit Design', 'Sponsor Lockup Alignment', 'Print-Ready Vector Files'],
    aspect: 'square',
    presentation: {
      type: 'jersey',
      data: {
        colorways: [
          {
            name: 'Bone & Slate',
            body: '#F0ECE3',
            accent: '#183C42',
            trim: '#183C42',
            ink: '#151818',
            pattern: 'diagonal',
            number: '09',
            club: 'ADDU XI',
          },
          {
            name: 'Night Floodlight',
            body: '#111618',
            accent: '#B78C56',
            trim: '#EFEAE0',
            ink: '#F4F1EA',
            pattern: 'chevron',
            number: '11',
            club: 'ADDU XI',
          },
        ],
      },
    },
  },
  {
    id: 'prj-08',
    slug: 'architectural-studio-website',
    title: 'Kuda Studio Editorial Website',
    category: 'Websites & Systems',
    categorySlug: 'websites',
    year: '2025',
    client: 'Kuda Photography & Interiors',
    summary:
      'Quiet, image-first editorial portfolio with instant gallery filtering and custom client booking flow.',
    narrative:
      'Built on Next.js App Router with obsessive attention to typography, responsive image loading, and calm whitespace so architectural photography remains the sole hero.',
    deliverables: ['Editorial Art Direction', 'Next.js Frontend Build', 'CMS-Ready Schema'],
    aspect: 'landscape',
    presentation: {
      type: 'digital',
      data: {
        appName: 'Kuda Studio',
        urlBar: 'kudastudio.mv',
        mode: 'editorial',
        accent: '#8C6D46',
        summaryMetric: '99 Lighthouse Performance',
        rows: [
          { label: '01 · Selected Architectural Commissions', meta: 'Editorial Masonry Index', status: 'Live' },
          { label: '02 · Print Editions & Licensing', meta: 'Enquiry-driven catalog', status: 'Live' },
          { label: '03 · Studio Journal & Credits', meta: 'CMS-backed entries', status: 'Live' },
        ],
      },
    },
  },
];

export const ventures: Venture[] = [
  {
    id: 'ven-01',
    slug: 'kitforge-mv',
    index: '01',
    name: 'KitForge MV',
    kind: 'Productized Design Service',
    status: 'live',
    year: '2025',
    problem:
      'Local football and futsal clubs struggled with slow back-and-forth artwork approvals and mismatched factory print files.',
    solution:
      'A streamlined custom kit platform turning club concepts into calibrated, sublimation-ready jersey packs with squad sizing sheets.',
    highlights: ['Curated kit architectures', 'Squad roster sizing', 'Factory-ready vector packs'],
    previewVariant: 'kitforge',
  },
  {
    id: 'ven-02',
    slug: 'paperwork-mv',
    index: '02',
    name: 'Paperwork MV',
    kind: 'Business Compliance Platform',
    status: 'in-development',
    year: '2025',
    problem:
      'Small business owners across the Maldives routinely lose hours to scattered GST deadlines, registration forms, and Xpat paperwork.',
    solution:
      'A calm, step-by-step workspace built for local compliance — organizing filing calendars, document checklists, and submission archives.',
    highlights: ['MIRA & GST deadline tracker', 'Guided registration flows', 'Encrypted document vault'],
    previewVariant: 'paperwork',
  },
  {
    id: 'ven-03',
    slug: 'atoll-studio-cms',
    index: '03',
    name: 'Atoll Studio CMS',
    kind: 'Internal Publishing Engine',
    status: 'in-development',
    year: '2025',
    problem:
      'Creative founders outgrow rigid website builders yet do not want bloated WordPress installs to publish case studies and services.',
    solution:
      'A lightweight PostgreSQL & Prisma content system architected to power ahmedadil.me and future client editorial portfolios.',
    highlights: ['Typed Prisma schemas', 'Structured gallery models', 'Zero-bloat editorial UI'],
    previewVariant: 'cms',
  },
];

export const processStages: ProcessStage[] = [
  {
    id: 'proc-01',
    index: '01',
    title: 'Discover',
    description:
      'Every engagement starts with a clear, practical conversation. We map the business context, regulatory or technical constraints, and what a concrete win looks like.',
    output: 'Scope brief · Timeline · Fixed milestones',
  },
  {
    id: 'proc-02',
    index: '02',
    title: 'Design',
    description:
      'Direction becomes tangible early — brand specimens, jersey proofs, interface wireframes, or document workflows. You review real artifacts rather than vague decks.',
    output: 'Visual direction · Interactive or print proofs',
  },
  {
    id: 'proc-03',
    index: '03',
    title: 'Build',
    description:
      'Focused execution across paperwork, design production, or full-stack code. Clean files, clear checkpoints, and zero guesswork while work is underway.',
    output: 'Production assets · Verified filings · Tested code',
  },
  {
    id: 'proc-04',
    index: '04',
    title: 'Deliver',
    description:
      'Finished work handed over with organized source files, clear documentation, and practical guidance so you can operate with confidence from day one.',
    output: 'Master handover · Documentation · Ongoing support',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'tst-01',
    quote:
      'Ahmed took the quarterly compliance and registration work we used to dread and turned it into a calm, predictable routine. Everything is filed accurately, documented properly, and always ahead of deadline.',
    name: 'Mariyam Nasheed',
    role: 'Managing Director',
    company: 'Malé Traders Co-op',
    discipline: 'Business Services',
    year: '2025',
  },
  {
    id: 'tst-02',
    quote:
      'The kits he designed gave our club an unmistakable identity on the pitch. Every detail from crest alignment to print color came out sharp — three tournaments later, rival teams still ask who did our artwork.',
    name: 'Ibrahim Shifau',
    role: 'Club Captain',
    company: 'Hulhumalé Futsal Club',
    discipline: 'Custom Jerseys & Branding',
    year: '2025',
  },
  {
    id: 'tst-03',
    quote:
      'Instead of pitching an overcomplicated dashboard, Ahmed built the exact operations platform our dispatch team needed. No bloat, no friction — it simply works the way our business works.',
    name: 'Aishath Raoof',
    role: 'Operations Lead',
    company: 'Island Logistics & Supply',
    discipline: 'Digital Solutions',
    year: '2024',
  },
];
