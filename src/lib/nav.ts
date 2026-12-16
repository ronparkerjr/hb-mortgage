import {
  RefreshCw,
  FileText,
  Star,
  Calculator,
  Upload,
  type LucideIcon,
} from "lucide-react";

export interface NavLeaf {
  label: string;
  to: string;
  description?: string;
  icon?: LucideIcon;
  /** Optional external URL. When set, renders as an anchor opening in a new tab. */
  href?: string;
}

export interface NavGroup {
  label: string;
  children: NavLeaf[];
}

export interface NavTop {
  label: string;
  to?: string;
  group?: NavGroup;
}

/** Top-level desktop nav. Single links use `to`; dropdowns use `group`. */
export const primaryNav: NavTop[] = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "About",
    to: "/about-us",
  },
  {
    label: "Buy a home",
    to: "/home-purchase",
  },
  {
    label: "Refinance",
    to: "/home-refinance",
  },
  {
    label: "Meet the Team",
    to: "/meet-the-team",
  },
  {
    label: "Resources",
    group: {
      label: "Resources",
      children: [
        {
          label: "Loan programs",
          to: "/loan-programs",
          description:
            "Conventional, FHA, VA, and alternative residential options.",
          icon: FileText,
        },
        {
          label: "Loan process",
          to: "/loan-process",
          description: "What to expect from application to closing.",
          icon: RefreshCw,
        },
        {
          label: "Mortgage calculators",
          to: "/mortgage-calculators",
          description: "Estimate payments, affordability, and equity.",
          icon: Calculator,
        },
        {
          label: "Uploads",
          to: "/uploads",
          description: "Send documents securely through your application.",
          icon: Upload,
        },
        {
          label: "Our reviews",
          to: "/#client-reviews",
          description: "Verified client feedback from Google and Zillow.",
          icon: Star,
        },
        {
          label: "Leave a Review",
          to: "#leave-a-review",
          href: "https://www.google.com/maps/search/?api=1&query=Home+Base+Mortgage+Group+Biddeford+ME",
          description: "Share your experience on Google.",
          icon: Star,
        },
      ],
    },
  },
  {
    label: "Contact",
    to: "/contact-us",
  },
];

/** Utility bar links (top strip). */
export const utilityLinks: NavLeaf[] = [];

/** Footer link columns. */
export const footerNav: { title: string; links: NavLeaf[] }[] = [
  {
    title: "Buy & Refinance",
    links: [
      { label: "Home purchase", to: "/home-purchase" },
      { label: "Refinance", to: "/home-refinance" },
      { label: "Loan programs", to: "/loan-programs" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Loan process", to: "/loan-process" },
      { label: "Mortgage calculators", to: "/mortgage-calculators" },
      { label: "Uploads", to: "/uploads" },
      { label: "Our reviews", to: "/#client-reviews" },
      {
        label: "Leave a Review",
        to: "#",
        href: "https://www.google.com/maps/search/?api=1&query=Home+Base+Mortgage+Group+Biddeford+ME",
      },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About us", to: "/about-us" },
      { label: "Meet the Team", to: "/meet-the-team" },
      { label: "Contact", to: "/contact-us" },
    ],
  },
];

export const legalLinks: NavLeaf[] = [
  { label: "Legal", to: "/legal" },
  { label: "Privacy policy", to: "/privacy-policy" },
  { label: "Accessibility statement", to: "/accessibility-statement" },
  { label: "Site map", to: "/site-map" },
];

/** Verified HB online application destination (Blink Mortgage). */
export const APPLY_URL =
  "https://www.blink.mortgage/app/signup/p/homebasemortgagegroupllc/ianbushover";

/** Company facts (pending owner confirmation before launch). */
export const company = {
  legalName: "Home Base Mortgage Group, LLC",
  shortName: "HB Mortgage Group",
  nmls: "1621025",
  phone: "(207) 215-5071",
  phoneHref: "tel:+12072155071",
  email: "ian@hbmortgagegroup.com",
  emailHref: "mailto:ian@hbmortgagegroup.com",
  addressLines: ["40 Main St., Suite 13-140", "Biddeford, ME 04005"],
  serviceArea: "Maine & New Hampshire",
  nmlsConsumerAccessUrl: "https://www.nmlsconsumeraccess.org/",
} as const;

/** All routes that exist as placeholders (tracked unfinished). */
export const scaffoldRoutes = [
  "/home-purchase",
  "/home-refinance",
  "/loan-programs",
  "/mortgage-calculators",
  "/loan-process",
  "/mortgage-basics",
  "/online-forms",
  "/faq",
  "/blog",
  "/about-us",
  "/contact-us",
  "/select-loan-officer",
  "/pre-qualify",
  "/apply-now",
  "/personalized-quote",
  "/download-app",
  "/download-ebook",
  "/thank-you",
  "/legal",
  "/privacy-policy",
  "/accessibility-statement",
  "/site-map",
] as const;
