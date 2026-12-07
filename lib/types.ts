export interface Service {
  id: string;
  slug: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  offerings: string[];
  image: string;
  accent: 'sand' | 'ocean' | 'coral' | 'ink';
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  categorySlug: 'jerseys' | 'logos' | 'canvas' | 'vectorization' | 'digital-products' | 'websites';
  year: string;
  client: string;
  summary: string;
  image: string;
  height: 'tall' | 'standard' | 'wide';
  featured?: boolean;
}

export interface Venture {
  id: string;
  name: string;
  kind: string;
  status: 'live' | 'in-development' | 'concept';
  description: string;
  highlights: string[];
  image?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
}

export interface ApproachStep {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface ProcessStage {
  id: string;
  index: string;
  title: string;
  description: string;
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
