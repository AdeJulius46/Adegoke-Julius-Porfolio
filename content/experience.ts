export interface ExperienceEntry {
  title: string;
  company: string;
  dateRange: string;
  location: string;
  bullets: string[];
}

/** Newest first. Keep titles and dates the same as the CV and LinkedIn. */
export const experience: ExperienceEntry[] = [
  {
    title: "Full Stack AI Developer (Contract)",
    company: "STAX",
    dateRange: "Jan 2026 – Sep 2026",
    location: "Lagos, Nigeria",
    bullets: [
      "Built Kitcheck, a restaurant platform for businesses with several branches: orders, kitchen workflow, inventory, tables and staff. NestJS backend services, Prisma, PostgreSQL and a Next.js frontend.",
      "Built the STAX mini-ERP covering customers, inventory, sales, invoices, receipts, payments and reports, with role-based access and downloadable PDF invoices.",
    ],
  },
  {
    title: "Frontend Developer (Contract)",
    company: "Afloria",
    dateRange: "Jul 2025 – Jun 2026",
    location: "United States",
    bullets: [
      "Built the frontend of a wedding planning platform: guest lists, RSVPs, budgeting, vendor search and messaging, and a wedding website builder.",
      "Built the planning dashboard, which charts RSVP status and budget use for each couple. Next.js and TypeScript, with NestJS backend services.",
    ],
  },
  {
    title: "WordPress Developer (Contract)",
    company: "Odio Digital",
    dateRange: "Apr 2025 – Sep 2025",
    location: "Edmonton, Canada",
    bullets: [
      "Maintained several client websites and cut page load time by 35% through caching, image optimization and performance tuning.",
      "Built responsive pages, fixed layout problems across browsers, and kept event listings and promotional content up to date.",
    ],
  },
  {
    title: "WordPress Developer",
    company: "TheMoneyMediaBlog",
    dateRange: "Oct 2024 – 2025",
    location: "Canada",
    bullets: [
      "Organized post/article layouts — preview images, headline, date, summary — for quick scanning.",
      "Built responsive templates so users on desktop, mobile, or tablet can read comfortably.",
    ],
  },
  {
    title: "Fullstack Developer (Contract)",
    company: "Onepacplus",
    dateRange: "Jul 2024 – Mar 2025",
    location: "Mansfield, TX, United States",
    bullets: [
      "Built custom Shopify storefront interfaces and connected REST APIs for live product and inventory data.",
      "Integrated payment gateways and third-party apps. SEO and marketing automation work grew sales traffic by 25%.",
    ],
  },
  {
    title: "WordPress Developer (Contract)",
    company: "Ogbomoso Recreation Club",
    dateRange: "Jul 2024 – Jan 2025",
    location: "Ogbomoso, Nigeria",
    bullets: [
      "Built and maintained the club website with WordPress, Elementor and PHP, including child themes and Yoast SEO.",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Granular X",
    dateRange: "Mar 2024 – Jul 2024",
    location: "Lagos, Nigeria",
    bullets: [
      "Built a real-time application with payment integration, working closely with designers on the interface.",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Zetabot",
    dateRange: "Apr 2023 – Jan 2024",
    location: "Nigeria",
    bullets: [
      "Built a responsive web app and redesigned its onboarding. Interactive video raised average session time by 30%.",
    ],
  },
];
