export type ChallengeSolution = {
  challenge: string;
  solution: string;
};

/** Bespoke in-card UI previews for projects without a public screenshot */
export type ProjectPreview = 'peak-salaries';

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  role?: string;
  tags: string[];
  highlights: string[];
  impact?: string;
  url: string;
  featured: boolean;
  /** Screenshot in /public (16:10) */
  image?: string;
  /** Custom rendered preview, used when no screenshot is available */
  preview?: ProjectPreview;
  /** Set when live URL is not ready yet */
  comingSoon?: boolean;
  /** Client / proprietary work with no public URL */
  proprietary?: boolean;
  problem: string;
  whatIBuilt: string;
  keyFeatures: string[];
  techStack: string[];
  challenges: ChallengeSolution[];
};

const projects: Project[] = [
  /* ───────────── Featured (display order) ───────────── */
  {
    slug: 'loop',
    title: 'Loop',
    tagline: 'Bilingual operations platform for Egyptian local brands',
    role: 'Senior Frontend Engineer · Teleoceans',
    tags: ['SaaS', 'Multi-tenant', 'EN/AR RTL', 'Mobile'],
    highlights: [
      'Built the Arabic-first RTL public website and a multi-tenant company dashboard covering invoices and bills, credit notes, payments, inventory, cash & bank, accounting, billing and per-company branding.',
      'Built the React Native (Expo) mobile app in EN/AR with barcode scanning, secure token storage and OpenAPI-generated types.',
    ],
    url: 'https://loopeg.com',
    image: '/projects/loop.png',
    featured: true,
    problem:
      'Egyptian local brands were running sales, stock and finances across spreadsheets and disconnected tools, most of which treat Arabic as an afterthought. They needed one bilingual platform for daily operations, usable on the web and on the shop floor.',
    whatIBuilt:
      'I built the Arabic-first RTL public website and the multi-tenant company dashboard, where each company manages invoices and bills, credit notes, payments, inventory, cash & bank, accounting and billing under its own branding. I also built the React Native (Expo) mobile app in English and Arabic, with barcode scanning for stock workflows, secure token storage and OpenAPI-generated types so the app stays in lockstep with the backend contract.',
    keyFeatures: [
      'Arabic-first RTL public website with full English support',
      'Multi-tenant company dashboard with per-company branding',
      'Invoices and bills, credit notes and payments',
      'Inventory, cash & bank, accounting and billing modules',
      'Expo / React Native mobile app in EN/AR with barcode scanning',
      'Secure token storage and OpenAPI-generated, type-safe API clients',
      'TanStack Query data layer and Dockerised delivery',
    ],
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'TanStack Query',
      'Expo / React Native',
      'Docker',
    ],
    challenges: [
      {
        challenge:
          'Dense financial screens (ledgers, invoices, stock tables) that must read naturally in both Arabic RTL and English LTR.',
        solution:
          'Direction-aware layout primitives and logical spacing throughout, with tables, numerals and forms checked in both directions rather than mirrored as an afterthought.',
      },
      {
        challenge: 'Keeping the web dashboard and the mobile app in sync with a fast-moving API.',
        solution:
          'OpenAPI-generated types shared across clients, so contract changes surface as TypeScript errors instead of runtime bugs.',
      },
      {
        challenge: 'Serving many companies from one dashboard without leaking data or branding.',
        solution:
          'Tenant-scoped data fetching and caching through TanStack Query, with per-company branding applied at the layout level.',
      },
    ],
  },
  {
    slug: 'qwicoo',
    title: 'Qwicoo',
    tagline: 'End-to-end bilingual (EN/AR) restaurant SaaS platform.',
    role: 'Founder & Solo Product Engineer',
    tags: ['SaaS', 'Hospitality', 'EN/AR RTL'],
    highlights: [
      'Built an end-to-end bilingual (EN/AR) restaurant SaaS covering guest QR table ordering, cashier/POS, kitchen display screens, inventory and reporting.',
      'Designed and shipped solo from product architecture to live restaurant operations.',
    ],
    url: 'https://qwicoo.com',
    image: '/projects/qwicoo.png',
    featured: true,
    problem:
      'Restaurants were juggling paper tickets, separate POS hardware and disconnected stock sheets, with little support for Arabic-speaking guests and staff. They needed one bilingual system covering the full journey from a guest scanning a table QR code to the end-of-day report.',
    whatIBuilt:
      'I founded Qwicoo and built it solo: product architecture, UX and implementation through to live restaurant operations. Guests scan a QR code at the table to browse the menu and order; orders flow to the cashier/POS and kitchen display screens, while managers track inventory and reporting, all in English and Arabic.',
    keyFeatures: [
      'Guest QR table ordering in English and Arabic',
      'Cashier / POS workflow for staff',
      'Kitchen display screens for live order preparation',
      'Inventory management',
      'Operational reporting for restaurant owners',
      'Full EN/AR RTL/LTR support across guest and staff surfaces',
    ],
    techStack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'EN/AR RTL'],
    challenges: [
      {
        challenge:
          'One product serving very different users: guests on their phones, cashiers at a till and cooks reading a kitchen screen.',
        solution:
          'Separate, purpose-built surfaces for each role, sharing one design system and data model so an order reads consistently from table to kitchen.',
      },
      {
        challenge: 'Owning every layer as a solo founder without the product sprawling.',
        solution:
          'Scoped the platform around the core order lifecycle first, then layered inventory and reporting on the same foundations.',
      },
    ],
  },
  {
    slug: 'peak-salaries',
    title: 'Peak Salaries',
    tagline: 'End-to-end full-stack payroll application for Peak Point teams, from hours to payslip.',
    role: 'Solo Product Engineer',
    tags: ['Full-stack', 'Payroll', 'Internal tool'],
    highlights: [
      'Built an end-to-end full-stack payroll application for Peak Point teams, from hours to payslip, with permanent IDs, approval gates, audit trails and passwordless email-link/code sign-in.',
      'Shipped solo from database schema and auth to production payroll workflows.',
    ],
    url: 'https://peak-salaries.vercel.app',
    preview: 'peak-salaries',
    featured: true,
    problem:
      'Peak Point teams were calculating pay from hours by hand, with no reliable record of who approved what. Payroll needed a single, auditable flow from logged hours to final payslip.',
    whatIBuilt:
      'I built the whole application solo, from the PostgreSQL schema and Supabase auth to the production payroll workflows. Each person has a permanent ID; hours move through approval gates before pay is calculated, every change lands in an audit trail, and staff sign in passwordlessly with an email link or one-time code.',
    keyFeatures: [
      'Hours-to-payslip payroll workflow',
      'Permanent employee IDs as a stable record across pay runs',
      'Approval gates before payroll is finalised',
      'Audit trail of changes and approvals',
      'Passwordless sign-in via email link or one-time code',
      'Supabase + PostgreSQL schema designed from scratch',
    ],
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    challenges: [
      {
        challenge: 'Payroll mistakes are costly and must be traceable.',
        solution:
          'Explicit approval gates and an audit trail, so every figure on a payslip can be traced back to approved hours and the person who signed them off.',
      },
      {
        challenge: 'Secure access for staff without the overhead of password management.',
        solution:
          'Passwordless email-link and code sign-in, keeping the login simple while access stays tied to a verified email.',
      },
    ],
  },
  {
    slug: 'erasmus-egypt',
    title: 'Erasmus+ Egypt',
    tagline: 'Public portal for the National Erasmus+ Office in Egypt.',
    role: 'Senior Frontend Engineer',
    tags: ['Education', 'Public sector', 'EN/AR RTL'],
    highlights: [
      'Public portal for the National Erasmus+ Office in Egypt featuring opportunities, news and events, webinars, alumni stories, user accounts and language switching.',
      'Full EN/AR RTL/LTR support and performance optimisation for a high-traffic public audience.',
    ],
    url: 'https://erasmus.edu.eg',
    image: '/projects/erasmus.png',
    featured: true,
    problem:
      'Egyptian students, universities and alumni needed one trustworthy, bilingual place to discover Erasmus+ opportunities and follow the programme, served fast to a large public audience.',
    whatIBuilt:
      'Frontend for the National Erasmus+ Office portal: opportunities, news and events, webinars, alumni stories, user accounts and language switching, with full English/Arabic RTL/LTR support and performance optimisation for high public traffic.',
    keyFeatures: [
      'Opportunities catalogue for students and institutions',
      'News, events and webinars',
      'Alumni stories',
      'User accounts with Firebase',
      'Language switching with full EN/AR RTL/LTR support',
      'Performance optimisation for a high-traffic public audience',
    ],
    techStack: [
      'Next.js 14',
      'React 18',
      'TypeScript',
      'MUI',
      'Radix UI',
      'React Query',
      'Firebase',
    ],
    challenges: [
      {
        challenge: 'Content-heavy pages that must work equally well in Arabic and English.',
        solution:
          'Direction-aware MUI and Radix components, with typography and layouts tuned for each language rather than simply mirrored.',
      },
      {
        challenge: 'Keeping a public portal fast under heavy traffic.',
        solution:
          'Lean rendering paths, cached data fetching with React Query and disciplined asset loading.',
      },
    ],
  },
  {
    slug: 'homie',
    title: 'Homie',
    tagline: 'Home essentials, kitchenware and decor e-commerce store in Egypt.',
    role: 'Frontend Engineer',
    tags: ['E-commerce', 'Retail'],
    highlights: [
      'Home essentials, kitchenware and decor e-commerce store in Egypt with product catalogues, bundles, curated looks, offers and order tracking.',
      'Responsive, fast shopping experience across mobile and desktop.',
    ],
    url: 'https://homie-eg.com',
    image: '/projects/homie.png',
    featured: true,
    problem:
      'Shoppers in Egypt wanted an easy way to browse and buy home essentials, kitchenware and decor online, with inspiration and offers rather than a flat product list.',
    whatIBuilt:
      'Frontend for the Homie store: product catalogues, bundles, curated looks, offers and order tracking, built as a responsive, fast shopping experience across mobile and desktop.',
    keyFeatures: [
      'Product catalogues for home essentials, kitchenware and decor',
      'Bundles and curated looks to inspire larger baskets',
      'Offers and promotions',
      'Order tracking',
      'Responsive, performance-minded storefront on mobile and desktop',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    challenges: [
      {
        challenge: 'Large catalogues that still feel curated and easy to browse.',
        solution:
          'Bundles and curated looks alongside clear category navigation, so shoppers can browse by inspiration or by need.',
      },
      {
        challenge: 'Image-heavy pages that must stay fast on mobile networks.',
        solution: 'Disciplined image loading, lean page structure and responsive layouts.',
      },
    ],
  },

  /* ───────────── Additional (display order) ───────────── */
  {
    slug: 'tanklist',
    title: 'TankList',
    tagline: 'Global business-for-sale and franchise marketplace.',
    role: 'Lead Front-End Developer',
    tags: ['Marketplace', 'CMS'],
    highlights: [
      'Large-scale discovery with dynamic filtering across industries',
      'Strapi headless CMS for dynamic content and scalable listings',
    ],
    url: 'https://tanklist.com/',
    featured: false,
    problem:
      'Buyers, sellers and franchisors needed a single platform to list, discover and transact on businesses worldwide, with clarity, trust and speed at scale.',
    whatIBuilt:
      'Lead frontend for a large-scale platform for listing, buying, selling and franchising businesses worldwide. Integrated Strapi as a headless CMS for dynamic content, with discovery, listings and core marketplace flows that stay fast as the catalogue grows.',
    keyFeatures: [
      'Search and filter-heavy browsing across industries',
      'CMS-driven content areas powered by Strapi',
      'Responsive layouts and consistent component patterns',
      'Listing architecture that stays maintainable at catalogue scale',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Strapi'],
    challenges: [
      {
        challenge: 'Complex data surfaces without overwhelming the UI.',
        solution:
          'Progressive disclosure, strong typographic hierarchy and reusable filter/list modules.',
      },
      {
        challenge: 'Keeping performance acceptable with rich pages and a growing catalogue.',
        solution: 'Lean rendering paths, careful list patterns and asset discipline.',
      },
    ],
  },
  {
    slug: 'voliop',
    title: 'Voliop',
    tagline: 'Bilingual EN/AR equestrian marketplace with full RTL/LTR support, auctions and auth.',
    role: 'Frontend Developer',
    tags: ['Marketplace', 'EN/AR RTL'],
    highlights: [
      'English / Arabic UX with proper RTL and LTR layout switching',
      'Auctions, authentication and multiple API integrations',
    ],
    url: 'https://voliop.vercel.app/',
    featured: false,
    problem:
      'Equestrian buyers and sellers needed one place to trade horses, join auctions and book services, without juggling fragmented sites.',
    whatIBuilt:
      'Frontend for a bilingual equestrian marketplace with auctions and authentication, built with Next.js, TypeScript and Tailwind, including dynamic routing, a modular service-based architecture and multiple REST API integrations.',
    keyFeatures: [
      'Bilingual English and Arabic with correct RTL/LTR behaviour',
      'Auction and listing experiences with dynamic routing',
      'Login and registration wired into the product auth model',
      'Integrations with backend REST APIs',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    challenges: [
      {
        challenge:
          'Serving two reading directions and languages without duplicating layouts or breaking reuse.',
        solution:
          'Direction-aware layout primitives and shared components tested in both LTR and RTL.',
      },
    ],
  },
  {
    slug: 'c-trips',
    title: 'C-Trips',
    tagline: 'Custom senior school trips and camps platform in Egypt.',
    role: 'Senior Frontend Engineer · Teleoceans',
    tags: ['Travel', 'Education'],
    highlights: [
      'Platform for custom senior school trips and camps',
      'Modern Next.js 16 / React 19 stack with typed, validated data flows',
    ],
    url: 'https://c-trips.com',
    featured: false,
    problem:
      'Schools and families in Egypt needed a clear, trustworthy way to discover and arrange custom senior trips and camps.',
    whatIBuilt:
      'Frontend for C-Trips on a modern Next.js 16 and React 19 stack, with TanStack Query for server state, Zustand for client state and Zod for validated, type-safe data.',
    keyFeatures: [
      'Custom senior school trip and camp experiences',
      'Responsive, mobile-first UI built with Tailwind CSS 4',
      'TanStack Query and Zustand state architecture',
      'Zod-validated forms and data',
    ],
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'TanStack Query',
      'Zustand',
      'Zod',
    ],
    challenges: [
      {
        challenge: 'Presenting bespoke trips clearly to both schools and parents.',
        solution:
          'Clear information hierarchy and validated enquiry flows that keep the experience simple on mobile.',
      },
    ],
  },
  {
    slug: 'helbing',
    title: 'Helbing World',
    tagline: 'Subscription-based Arabic content platform with gated access.',
    role: 'Frontend Developer',
    tags: ['Media', 'Subscriptions', 'RTL'],
    highlights: [
      'Authentication plus paywall for exclusive weekly releases',
      'Dynamic blog and media pages for articles, podcasts and dialogues',
    ],
    url: 'https://helbing.vercel.app/',
    featured: false,
    problem:
      'Readers wanted a calm, Arabic-first space for weekly blogs, podcasts and creative exercises, while the business needed accounts, subscriptions and gated premium content.',
    whatIBuilt:
      'Full frontend for Helbing World: a polished, on-brand experience with RTL-native layouts, authentication, paywalled content and rich editorial pages.',
    keyFeatures: [
      'RTL tuned for long-form Arabic reading',
      'Login, sign-up and password reset flows',
      'Subscription and paywall patterns for exclusive weekly content',
      'Dynamic routing for articles, podcasts and translated dialogues',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    challenges: [
      {
        challenge: 'Balancing a subscription paywall with a smooth reading experience.',
        solution:
          'Clear states for signed-out and subscribed users, with focused CTAs that do not interrupt the content hierarchy.',
      },
    ],
  },
  {
    slug: 'aura-space',
    title: 'Aura Space',
    tagline: 'Workspace management system with analytics, client tracking and financial reporting.',
    role: 'Lead Frontend Developer',
    tags: ['Dashboard', 'Analytics'],
    highlights: [
      'Analytics, client tracking and financial reporting',
      'Chart.js visualisations for operational data',
    ],
    url: 'https://github.com/mrwan14/aura-space-showcase/tree/main/images',
    featured: false,
    problem:
      'Workspace operators needed one place to track clients, monitor performance and understand their finances without switching tools.',
    whatIBuilt:
      'Frontend for Aura Space: workspace management with client tracking, analytics dashboards and financial reporting, structured so new admin modules can land cleanly.',
    keyFeatures: [
      'Client and workspace-oriented navigation',
      'Chart.js analytics designed for scannability',
      'Financial reporting views',
      'Extensible UI patterns for evolving admin workflows',
    ],
    techStack: ['React.js', 'TypeScript', 'REST APIs', 'Chart.js'],
    challenges: [
      {
        challenge: 'Dense operational data without a cluttered interface.',
        solution: 'Grid systems, spacing rhythm and progressive detail in panels and tables.',
      },
    ],
  },
  {
    slug: 'new-home-vision',
    title: 'New Home Vision',
    tagline: 'Real estate lead-generation platform with ZIP-code search and custom property filtering.',
    role: 'Frontend Developer',
    tags: ['Real estate', 'Lead gen'],
    highlights: [
      'ZIP-code property search with investor-relevant filters',
      'Third-party REST APIs and dynamic filtering',
    ],
    url: '#',
    featured: false,
    comingSoon: true,
    problem:
      'Real estate investors needed to discover high-potential properties by ZIP code and custom criteria without slow manual research.',
    whatIBuilt:
      'A lead-generation frontend that connects search, filtering and listing views to third-party property APIs so users can evaluate opportunities in one workflow.',
    keyFeatures: [
      'Search organised around ZIP codes and investor-relevant filters',
      'Dynamic filtering aligned with third-party property data',
      'Type-safe Next.js and TypeScript codebase with clear API boundaries',
    ],
    techStack: ['Next.js', 'TypeScript', 'REST APIs'],
    challenges: [
      {
        challenge: 'API latency, partial data and varying fields from external providers.',
        solution:
          'Defensive UI states, consistent empty and error handling, and filters that degrade gracefully when fields are missing.',
      },
    ],
  },
  {
    slug: 'marbat',
    title: 'Marbat',
    tagline:
      'Multi-platform equestrian marketplace for riders, trainers and stable operators.',
    role: 'Lead Frontend Developer',
    tags: ['Marketplace', 'Web + Mobile'],
    highlights: [
      'Next.js marketing site plus a Flutter rider app',
      'Firebase auth, notifications and booking flows',
    ],
    url: 'https://marbat-landing.vercel.app',
    featured: false,
    problem:
      'Riders, trainers and stable operators needed one product to discover services, book and manage operations instead of fragmented tools.',
    whatIBuilt:
      'Led frontend across both platforms: a Next.js 16, TypeScript and Tailwind marketing site, and a Flutter rider app with Firebase authentication covering onboarding, service browsing, stable profiles, bookings, order tracking, favourites and account management.',
    keyFeatures: [
      'Marketing-driven Next.js landing site',
      'Flutter rider app: onboarding, browsing, stables, bookings, orders, favourites, account',
      'Firebase authentication and notifications',
      'Booking flows and order status tracking',
    ],
    techStack: ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'Flutter', 'Firebase'],
    challenges: [
      {
        challenge: 'One product story across web marketing and a feature-heavy mobile app.',
        solution:
          'Clear platform boundaries: Next.js for the public site, Flutter for rider modules, and a shared product language for bookings and profiles.',
      },
    ],
  },
  {
    slug: 'lawfice',
    title: 'Lawfice',
    tagline:
      'AI-powered legal SaaS platform for creating, reviewing and managing contracts, with lawyer booking and career tools.',
    role: 'Frontend Developer',
    tags: ['LegalTech', 'AI', 'SaaS'],
    highlights: [
      'AI-assisted contract creation, review and management',
      'Lawyer booking and career tools',
    ],
    url: 'https://lawfice.vercel.app',
    featured: false,
    problem:
      'Individuals and businesses needed an accessible way to create and review contracts and reach legal professionals, without the cost and friction of traditional legal services.',
    whatIBuilt:
      'Frontend for Lawfice, an AI-powered legal SaaS platform covering contract creation, review and management, alongside lawyer booking and career tools.',
    keyFeatures: [
      'AI-powered contract creation and review',
      'Contract management workspace',
      'Lawyer booking',
      'Career tools for legal professionals',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    challenges: [
      {
        challenge: 'Making complex legal workflows feel approachable.',
        solution:
          'Guided, step-by-step flows and clear document states, so users always know where a contract stands.',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function hasLiveUrl(project: Project): boolean {
  return Boolean(project.url) && project.url !== '#' && !project.proprietary;
}

export const featuredProjects: Project[] = projects.filter((p) => p.featured);
export const otherProjects: Project[] = projects.filter((p) => !p.featured);

export { projects };
