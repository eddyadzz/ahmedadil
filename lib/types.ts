export type ServicePillarSlug =
  | 'business-services'
  | 'creative-design'
  | 'digital-solutions';

export type PortfolioCategorySlug =
  | 'jerseys'
  | 'logos'
  | 'canvas'
  | 'vectorization'
  | 'digital-products'
  | 'websites';

export interface SiteProfile {
  name: string;
  monogram: string;
  role: string;
  tagline: string;
  headlineLead: string;
  headlineItalic: string;
  headlineEnd: string;
  location: string;
  coordinates: string;
  availability: string;
  email: string;
  whatsappDisplay: string;
  whatsappHref: string;
  intro: string;
  portraitImage: string;
  aboutLead: string;
  aboutParagraphs: string[];
  aboutFacts: { label: string; value: string }[];
}

export interface ServicePillar {
  id: string;
  slug: ServicePillarSlug;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  offerings: string[];
  typicalTimeline: string;
  idealFor: string;
  deliverableNote: string;
}

export interface JerseyColorway {
  name: string;
  body: string;
  accent: string;
  trim: string;
  ink: string;
  pattern: 'topographic' | 'diagonal' | 'chevron';
  number: string;
  club: string;
}

export interface LogoSpecimen {
  monogram: string;
  wordmark: string;
  submark: string;
  bg: string;
  fg: string;
  accent: string;
  palette: string[];
  typefaceNote: string;
}

export interface CanvasSpecimen {
  dimensions: string;
  medium: string;
  edition: string;
  wallBg: string;
  palette: [string, string, string, string];
}

export interface VectorSpecimen {
  originalYear: string;
  sourceLabel: string;
  rebuiltLabel: string;
  brandTitle: string;
  brandSubtitle: string;
  anchorCount: string;
}

export interface DigitalProductSpecimen {
  appName: string;
  urlBar: string;
  mode: 'portal' | 'operations' | 'editorial';
  accent: string;
  summaryMetric: string;
  rows: { label: string; meta: string; status: string }[];
}

export type ProjectPresentation =
  | { type: 'jersey'; data: { colorways: JerseyColorway[] } }
  | { type: 'logo'; data: LogoSpecimen }
  | { type: 'canvas'; data: CanvasSpecimen }
  | { type: 'vectorization'; data: VectorSpecimen }
  | { type: 'digital'; data: DigitalProductSpecimen };

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  categorySlug: PortfolioCategorySlug;
  year: string;
  client: string;
  summary: string;
  narrative: string;
  deliverables: string[];
  aspect: 'tall' | 'wide' | 'landscape' | 'square';
  featured?: boolean;
  /** Optional CMS-managed image URL override when connected to Prisma/media storage */
  image?: string;
  presentation: ProjectPresentation;
}

export interface Venture {
  id: string;
  slug: string;
  index: string;
  name: string;
  kind: string;
  status: 'live' | 'in-development' | 'concept';
  year: string;
  problem: string;
  solution: string;
  highlights: string[];
  previewVariant: 'kitforge' | 'paperwork' | 'cms';
  url?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  discipline: string;
  year: string;
}

export interface ProcessStage {
  id: string;
  index: string;
  title: string;
  description: string;
  output: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'instagram' | 'linkedin' | 'x' | 'mail' | 'behance';
}
