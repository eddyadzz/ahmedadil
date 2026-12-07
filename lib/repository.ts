import {
  siteProfile,
  navigation,
  socials,
  services,
  portfolioCategories,
  projects,
  ventures,
  processStages,
  testimonials,
} from './content';
import type {
  SiteProfile,
  NavItem,
  SocialLink,
  ServicePillar,
  PortfolioProject,
  PortfolioCategorySlug,
  Venture,
  ProcessStage,
  Testimonial,
} from './types';

/**
 * Content Repository Abstraction
 * ---------------------------------------------------------------------------
 * All page and section components read through this layer.
 * When the custom PostgreSQL / Prisma CMS is integrated, swap the return
 * implementations here with Prisma queries without modifying UI components.
 */

export function getSiteProfile(): SiteProfile {
  return siteProfile;
}

export function getNavigation(): NavItem[] {
  return navigation;
}

export function getSocialLinks(): SocialLink[] {
  return socials;
}

export function getServices(): ServicePillar[] {
  return services;
}

export function getPortfolioCategories(): {
  slug: 'all' | PortfolioCategorySlug;
  label: string;
}[] {
  return portfolioCategories;
}

export function getPortfolioProjects(): PortfolioProject[] {
  return projects;
}

export function getPortfolioProjectBySlug(
  slug: string
): PortfolioProject | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getVentures(): Venture[] {
  return ventures;
}

export function getProcessStages(): ProcessStage[] {
  return processStages;
}

export function getTestimonials(): Testimonial[] {
  return testimonials;
}
