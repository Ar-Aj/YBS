// ============================================================
// YBS — Site-Wide Data & Types
// ============================================================

export const siteConfig = {
  name: 'Yacht Broker Services',
  shortName: 'YBS',
  tagline: 'Be the Architect of Your Future',
  url: 'https://www.yachtbroker.services',
  email: 'info@yachtbrokerservices.com',
  phone: '+1 954-383-8000',
  description:
    'Yacht Broker Services is a membership platform for independent brokers and boutique firms offering marketing, CRM and MLS access, back-office and transaction support, with up to 90% of gross commissions retained.',
} as const;

// Shared types
export type NavLink = {
  label: string;
  href: string;
};

export type Founder = {
  name: string;
  role: string;
  bio: string;
  image: string;
  placeholder?: boolean;
  linkedIn?: string;
};

export type FAQ = {
  question: string;
  answer: string;
  link?: { label: string; href: string };
};

export type FAQCategory = {
  title: string;
  id: string;
  items: FAQ[];
};

export type ServicePillar = {
  title: string;
  description: string;
  icon: string;
  features: string[];
};

export type Tier = {
  name: 'core' | 'enterprise';
  label: string;
  /** Percentage of gross commissions the member retains. */
  retention: number;
  /** Retention / YBS share, e.g. "75/25". */
  split: string;
  price: string;
  period: string;
};

export type ComparisonRow = {
  feature: string;
  traditional: string;
  ybs: string;
};

export type Step = {
  number: string;
  title: string;
  description: string;
};

export type InsightPost = {
  title: string;
  excerpt: string;
  tag: string;
  date: string;
  dateISO: string;
  slug: string;
  placeholder?: boolean;
};

export type Resource = {
  title: string;
  description: string;
  icon: string;
  available: boolean;
};
