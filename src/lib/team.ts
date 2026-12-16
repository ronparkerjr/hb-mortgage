import { company } from "@/lib/nav";

export interface TeamMember {
  /** Full name as it should appear on the page. */
  name: string;
  /** Job title / role. */
  role: string;
  /** Optional short bio (1–3 sentences). */
  bio?: string;
  /** Optional headshot URL. Falls back to a gold monogram tile. */
  photo?: string;
  /** Optional NMLS ID, shown under the role. */
  nmls?: string;
  email?: string;
  phone?: string;
  /** Featured members render in the large card at the top of the page. */
  featured?: boolean;
}

/**
 * HB Mortgage Group team roster.
 *
 * Only team members confirmed by the client are listed here. Additional
 * employees (names, titles, bios, and headshots) can be appended to this
 * array — the page layout adapts automatically.
 */
export const team: TeamMember[] = [
  {
    name: "Ian Bushover",
    role: "Owner & Mortgage Loan Originator",
    bio: "Ian leads Home Base Mortgage Group and works directly with buyers and homeowners across Maine and New Hampshire — from the first conversation through the closing table.",
    email: company.email,
    phone: company.phone,
    featured: true,
  },
  {
    name: "Jacob Auger",
    role: "Mortgage Loan Originator",
    bio: "Jacob works with homebuyers and real estate agents throughout Maine and New Hampshire, keeping communication clear and every deadline on track.",
  },
];
