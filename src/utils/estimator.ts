/**
 * Core estimation, diagnostic, and slot availability logic for raigen portfolio.
 * Pure calculations decoupled from React UI for fast unit testing.
 */

export type ServiceType = 'landing-page' | 'frontend-dev' | 'mvp-interface' | 'website-improvement';

export type DeliverySpeed = 'standard' | 'fast-track';

export interface ServiceOption {
  id: ServiceType;
  title: string;
  badge: string;
  description: string;
  basePrice: number;
  baseWeeks: number;
  deliverables: string[];
}

export const SERVICE_OPTIONS: Record<ServiceType, ServiceOption> = {
  'landing-page': {
    id: 'landing-page',
    title: 'High-Conversion Landing Page',
    badge: '01 / Landing Pages',
    description: 'Conversion-focused layouts, responsive design, clear messaging, and strong calls to action.',
    basePrice: 1200,
    baseWeeks: 2,
    deliverables: [
      'Conversion Architecture & Wireframing',
      'Pixel-perfect Next.js/React Implementation',
      'Mobile Responsive Optimization',
      'Speed & Core Web Vitals Polish'
    ]
  },
  'frontend-dev': {
    id: 'frontend-dev',
    title: 'Production Frontend Development',
    badge: '02 / Frontend Dev',
    description: 'Pixel-conscious interfaces, interactive components, mobile responsiveness, and clean code.',
    basePrice: 1900,
    baseWeeks: 3,
    deliverables: [
      'Modular Component Architecture',
      'Figma to Production-Ready Code',
      'State Management & API Integration',
      'Interactive Micro-interactions'
    ]
  },
  'mvp-interface': {
    id: 'mvp-interface',
    title: 'MVP & Product Interfaces',
    badge: '03 / MVP & Products',
    description: 'Functional web experiences that help founders bring an idea to life and validate it.',
    basePrice: 2400,
    baseWeeks: 4,
    deliverables: [
      'Full End-to-End User Flow Execution',
      'Authentication & Dashboard Layouts',
      'Clean Modular TypeScript Foundation',
      'Rapid Founder Iteration System'
    ]
  },
  'website-improvement': {
    id: 'website-improvement',
    title: 'Website Usability & Performance',
    badge: '04 / Improvements',
    description: 'UI fixes, usability improvements, performance investigation, and frontend refinements.',
    basePrice: 800,
    baseWeeks: 1,
    deliverables: [
      '3-Point Opportunity Overhaul',
      'Mobile UX Friction Elimination',
      'Asset Optimization & Core Web Vitals',
      'Typography & Spacing Harmonization'
    ]
  }
};

export interface AddOnOption {
  id: string;
  name: string;
  price: number;
  extraDays: number;
}

export const AVAILABLE_ADDONS: AddOnOption[] = [
  { id: 'conversion-audit', name: 'Conversion Psychology Audit', price: 400, extraDays: 2 },
  { id: 'cms-integration', name: 'CMS or Headless API Setup', price: 650, extraDays: 3 },
  { id: 'animations', name: 'Refined Micro-interactions & Motion', price: 500, extraDays: 2 },
  { id: 'seo-social', name: 'Search Engine & OpenGraph Optimization', price: 350, extraDays: 1 }
];

export interface EstimateResult {
  totalPrice: number;
  totalWeeks: number;
  deliveryDays: number;
  service: ServiceOption;
  selectedAddOns: AddOnOption[];
  speedMultiplier: number;
  isRush: boolean;
}

export function calculateProjectEstimate(
  serviceType: ServiceType,
  selectedAddOnIds: string[] = [],
  speed: DeliverySpeed = 'standard'
): EstimateResult {
  const service = SERVICE_OPTIONS[serviceType] || SERVICE_OPTIONS['landing-page'];
  const validAddOns = AVAILABLE_ADDONS.filter(a => selectedAddOnIds.includes(a.id));

  const addOnsCost = validAddOns.reduce((sum, item) => sum + item.price, 0);
  const addOnsDays = validAddOns.reduce((sum, item) => sum + item.extraDays, 0);

  const basePrice = service.basePrice + addOnsCost;
  const isRush = speed === 'fast-track';
  const speedMultiplier = isRush ? 1.25 : 1.0;
  const totalPrice = Math.round(basePrice * speedMultiplier);

  const baseDays = service.baseWeeks * 7 + addOnsDays;
  const deliveryDays = isRush ? Math.max(5, Math.round(baseDays * 0.6)) : baseDays;
  const totalWeeks = Number((deliveryDays / 7).toFixed(1));

  return {
    totalPrice,
    totalWeeks,
    deliveryDays,
    service,
    selectedAddOns: validAddOns,
    speedMultiplier,
    isRush
  };
}

/**
 * Validates and normalizes website URL input for Free Review requests
 */
export function validateWebsiteUrl(input: string): { isValid: boolean; normalizedUrl: string; error?: string } {
  const trimmed = input.trim();
  if (!trimmed) {
    return { isValid: false, normalizedUrl: '', error: 'Please enter your website URL' };
  }

  let formatted = trimmed;
  if (!/^https?:\/\//i.test(formatted)) {
    formatted = `https://${formatted}`;
  }

  try {
    const parsed = new URL(formatted);
    // Basic domain structure check (must have at least one dot in hostname e.g. domain.com)
    if (!parsed.hostname.includes('.') || parsed.hostname.endsWith('.')) {
      return { isValid: false, normalizedUrl: formatted, error: 'Please enter a valid domain (e.g. yourbrand.com)' };
    }
    return { isValid: true, normalizedUrl: parsed.origin + (parsed.pathname === '/' ? '' : parsed.pathname) };
  } catch {
    return { isValid: false, normalizedUrl: formatted, error: 'Please enter a valid website address' };
  }
}

/**
 * Validates email address format
 */
export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * Monthly client availability calculator (strictly 2 projects / month cap)
 */
export function getMonthlyAvailability(date = new Date()): {
  monthName: string;
  year: number;
  totalCapacity: number;
  bookedCount: number;
  remainingSlots: number;
  status: 'available' | 'last-slot' | 'booked';
} {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const monthName = monthNames[date.getMonth()];
  const year = date.getFullYear();

  // 2 slots per month capacity rule
  const totalCapacity = 2;
  // Deterministic realistic availability: 1 slot booked, 1 remaining
  const bookedCount = 1;
  const remainingSlots = totalCapacity - bookedCount;

  return {
    monthName,
    year,
    totalCapacity,
    bookedCount,
    remainingSlots,
    status: remainingSlots === 1 ? 'last-slot' : remainingSlots === 0 ? 'booked' : 'available'
  };
}
