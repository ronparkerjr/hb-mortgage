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
 * Names, titles, emails, and direct phone numbers are supplied by the client.
 * Headshots are still pending — each card falls back to a gold monogram tile
 * until a `photo` URL is added here.
 */
export const team: TeamMember[] = [
  {
    name: "Ian Bushover",
    role: "Owner",
    bio: "Ian leads Home Base Mortgage Group and works directly with buyers and homeowners across Maine and New Hampshire — from the first conversation through the closing table.",
    photo:
      "https://vibe.filesafe.space/1788700173943534517/attachments/9587a938-5640-4685-9b1b-0527a3d42ebc.jpg",
    nmls: "324863",
    email: "ian@hbmortgagegroup.com",
    phone: "207-215-5071",
    featured: true,
  },
  {
    name: "Elliott Colby",
    role: "Loan Officer",
    photo:
      "https://vibe.filesafe.space/1788700173943534517/attachments/427ef0e9-a9b7-461d-b8df-03301e2c8858.jpg",
    nmls: "1673525",
    email: "elliott@hbmortgagegroup.com",
    phone: "207-504-6215",
  },
  {
    name: "Aldi Guzja",
    role: "Loan Officer",
    nmls: "1680018",
    email: "aldi@hbmortgagegroup.com",
    phone: "207-615-9367",
  },
  {
    name: "Jacob Auger",
    role: "Loan Officer",
    nmls: "2174751",
    email: "jacob@hbmortgagegroup.com",
    phone: "207-205-0247",
  },
  {
    name: "Shyanne Williams",
    role: "Loan Assistant",
    email: "shy@hbmortgagegroup.com",
    phone: "207-710-7144",
  },
  {
    name: "Samuel Stevens",
    role: "Loan Officer",
    email: "sam@hbmortgagegroup.com",
    phone: "207-522-6110",
  },
  {
    name: "Darwin Joel Gulstrom",
    role: "Loan Officer",
    email: "joel@hbmortgagegroup.com",
    phone: "207-468-0476",
  },
];

/** Company contact details, re-exported for convenience. */
export { company };
