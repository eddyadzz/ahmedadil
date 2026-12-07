import type {
  Service,
  PortfolioProject,
  Venture,
  Testimonial,
  ApproachStep,
  NavItem,
  SocialLink,
} from './types';
export const site: {
  name: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  intro: string;
} = {
  name: 'Ahmed Adil',
  role: 'Business Solutions, Design & Technology',
  tagline: 'Business. Design. Technology.',
  location: 'Malé, Maldives',
  email: 'hello@ahmedadil.me',
  intro:
    'I help businesses get started, get seen, and get organized — combining practical business services, considered design and modern technology under one roof.',
};

export const navigation: NavItem[] = [
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/#work' },
  { label: 'Ventures', href: '/#ventures' },
  { label: 'About', href: '/#about' },
  { label: 'Process', href: '/#process' },
  { label: 'Contact', href: '/#contact' },
];

export const socials: SocialLink[] = [
  { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { label: 'X', href: 'https://x.com', icon: 'x' },
  { label: 'Email', href: 'mailto:hello@ahmedadil.me', icon: 'mail' },
];

export const services: Service[] = [
  {
    id: 'svc-business',
    slug: 'business-services',
    category: '01',
    title: 'Business Services',
    tagline: 'Get started, stay compliant',
    description:
      'From registration to filing, I handle the paperwork that keeps your business running — so you can focus on the work that matters.',
    offerings: [
      'GST filing & returns',
      'Business registration',
      'Xpat portal assistance',
      'Administrative support',
      'Business documentation',
    ],
    image:
      'https://images.pexels.com/photos/6814526/pexels-photo-6814526.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'sand',
  },
  {
    id: 'svc-design',
    slug: 'creative-design',
    category: '02',
    title: 'Creative Design',
    tagline: 'Get seen, get remembered',
    description:
      'Identity, artwork and print that give your brand a face — crafted with care, from first sketch to final file.',
    offerings: [
      'Logo & brand identity',
      'Custom football / futsal jerseys',
      'Canvas & print design',
      'Vectorization & artwork recreation',
    ],
    image:
      'https://images.pexels.com/photos/14700189/pexels-photo-14700189.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'ocean',
  },
  {
    id: 'svc-digital',
    slug: 'digital-solutions',
    category: '03',
    title: 'Digital Solutions',
    tagline: 'Get organized, get ahead',
    description:
      'Websites, platforms and internal tools built to fit the way your business actually works — not the other way around.',
    offerings: [
      'Websites & landing pages',
      'SaaS platforms & business apps',
      'Workflow automation',
      'AI-assisted product development',
    ],
    image:
      'https://images.pexels.com/photos/574069/pexels-photo-574069.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'ink',
  },
];

export const projects: PortfolioProject[] = [
  {
    id: 'prj-01',
    slug: 'island-futsal-kit',
    title: 'Island Futsal Kit Series',
    category: 'Custom Jersey',
    categorySlug: 'jerseys',
    year: '2025',
    client: 'Hulhumalé Futsal Club',
    summary:
      'A four-kit capsule blending atoll-inspired gradients with bold tournament-ready typography.',
    image:
      'https://images.pexels.com/photos/28996586/pexels-photo-28996586.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    height: 'tall',
    featured: true,
  },
  {
    id: 'prj-02',
    slug: 'cafe-rebrand',
    title: 'Rehanbahi Café Identity',
    category: 'Logo & Branding',
    categorySlug: 'logos',
    year: '2025',
    client: 'Rehanbahi Café',
    summary:
      'Complete identity — mark, menu system, signage and packaging — for a neighbourhood café relaunch.',
    image:
      'https://images.pexels.com/photos/15595038/pexels-photo-15595038.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    height: 'standard',
  },
  {
    id: 'prj-03',
    slug: 'atoll-canvas-series',
    title: 'Atoll Canvas Series',
    category: 'Canvas & Print',
    categorySlug: 'canvas',
    year: '2024',
    client: 'Private commission',
    summary:
      'A six-piece canvas collection celebrating lagoon light — reproduced at scale for a resort lobby.',
    image:
      'https://images.pexels.com/photos/4442082/pexels-photo-4442082.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    height: 'standard',
    featured: true,
  },
  {
    id: 'prj-04',
    slug: 'legacy-vectorization',
    title: 'Legacy Logo Vectorization',
    category: 'Vectorization',
    categorySlug: 'vectorization',
    year: '2024',
    client: 'Malé Traders Co-op',
    summary:
      'Rebuilt a 30-year-old hand-drawn mark as a crisp, infinitely scalable vector suite.',
    image:
      'https://images.pexels.com/photos/36389505/pexels-photo-36389505.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    height: 'standard',
  },
  {
    id: 'prj-05',
    slug: 'xpat-portal-helper',
    title: 'Xpat Portal Companion',
    category: 'Digital Product',
    categorySlug: 'digital-products',
    year: '2025',
    client: 'Internal venture',
    summary:
      'A guided tool that simplifies Maldives expat paperwork into a clear, step-by-step flow.',
    image:
      'https://images.pexels.com/photos/160107/pexels-photo-160107.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    height: 'standard',
    featured: true,
  },
  {
    id: 'prj-06',
    slug: 'trade-operations-platform',
    title: 'Trade Operations Platform',
    category: 'Website & System',
    categorySlug: 'websites',
    year: '2024',
    client: 'Logistics client',
    summary:
      'A business system unifying bookings, documents and reporting for a growing trading company.',
    image:
      'https://images.pexels.com/photos/2102416/pexels-photo-2102416.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    height: 'standard',
  },
  {
    id: 'prj-07',
    slug: 'tournament-jersey-x',
    title: 'Community Cup Jersey X',
    category: 'Custom Jersey',
    categorySlug: 'jerseys',
    year: '2024',
    client: 'Addu City FC',
    summary:
      'Match-day artwork for a community tournament — designed, proofed and delivered in five days.',
    image:
      'https://images.pexels.com/photos/27642322/pexels-photo-27642322.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    height: 'standard',
  },
  {
    id: 'prj-08',
    slug: 'studio-portfolio-site',
    title: 'Studio Portfolio Website',
    category: 'Website & System',
    categorySlug: 'websites',
    year: '2025',
    client: 'Photography studio',
    summary:
      'An editorial, image-led portfolio with a lightweight gallery and enquiry flow.',
    image:
      'https://images.pexels.com/photos/18096282/pexels-photo-18096282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    height: 'standard',
  },
];

export const ventures: Venture[] = [
  {
    id: 'ven-01',
    name: 'KitForge MV',
    kind: 'Product',
    status: 'live',
    description:
      'A jersey-design service productizing custom football and futsal kits for Maldivian clubs — from concept to print-ready files.',
    highlights: ['Design templates', 'Club ordering flow', 'Print-ready exports'],
  },
  {
    id: 'ven-02',
    name: 'Paperwork MV',
    kind: 'Platform',
    status: 'in-development',
    description:
      'A guided platform for GST filing and business registration, built to make government paperwork approachable for small businesses.',
    highlights: ['Step-by-step filing', 'Deadline reminders', 'Document vault'],
  },
  {
    id: 'ven-03',
    name: 'Atoll Studio CMS',
    kind: 'Internal tool',
    status: 'in-development',
    description:
      'The custom content system powering this website — managing projects, services and testimonials without touching code.',
    highlights: ['Content modeling', 'Media library', 'Role-based editing'],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'tst-01',
    quote:
      'Ahmed took a process we dreaded every quarter and made it painless. Filing, registration, everything — handled properly and on time.',
    name: 'Mariyam Nasheed',
    role: 'Director, Malé Traders Co-op',
  },
  {
    id: 'tst-02',
    quote:
      'The kits he designed gave our club a real identity. Three seasons on, people still ask who did our artwork.',
    name: 'Ibrahim Shifau',
    role: 'Captain, Hulhumalé Futsal Club',
  },
  {
    id: 'tst-03',
    quote:
      'He built the exact tool our team needed — no bloat, no fuss. It simply works, and it works the way we work.',
    name: 'Aishath Raoof',
    role: 'Operations Lead, logistics client',
  },
];

export const approach: ApproachStep[] = [
  {
    id: 'app-01',
    index: '01',
    title: 'Discover',
    description:
      'We start with a conversation — understanding your business, your constraints and what success actually looks like.',
  },
  {
    id: 'app-02',
    index: '02',
    title: 'Design',
    description:
      'Ideas become concrete: identity, documents, systems. You see real options, not abstract promises.',
  },
  {
    id: 'app-03',
    index: '03',
    title: 'Build',
    description:
      'I execute with care — filing, designing, coding — keeping you informed at every step.',
  },
  {
    id: 'app-04',
    index: '04',
    title: 'Deliver',
    description:
      'You get finished work, clear documentation and the confidence that everything is in order.',
  },
];

export const stats: { label: string; value: string }[] = [
  { label: 'Businesses supported', value: '60+' },
  { label: 'Design projects delivered', value: '120+' },
  { label: 'Years of combined practice', value: '6' },
  { label: 'Client repeat rate', value: '85%' },
];
