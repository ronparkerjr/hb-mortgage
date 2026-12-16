import { Link } from "react-router-dom";
import { ArrowRight, Mail, Phone, BadgeCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CompactHero } from "@/components/CompactHero";
import { company, APPLY_URL } from "@/lib/nav";
import { team, type TeamMember } from "@/lib/team";
import { cn } from "@/lib/utils";

const heroImg =
  "https://vibe.filesafe.space/1788700173943534517/assets/67fead86-6111-49ee-ac70-81ea12159b13.png";

/** Two-letter monogram used when a headshot isn't available yet. */
const initialsOf = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const Monogram = ({
  member,
  className,
  initialsClassName,
}: {
  member: TeamMember;
  className?: string;
  initialsClassName?: string;
}) => {
  if (member.photo) {
    return (
      <img
        src={member.photo}
        alt={`${member.name}, ${member.role}`}
        className={cn("h-full w-full object-cover object-top", className)}
        loading="lazy"
      />
    );
  }
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-primary",
        className,
      )}
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(70% 70% at 30% 20%, hsl(var(--primary-glow)) 0%, transparent 70%)",
        }}
      />
      <span
        className={cn(
          "relative font-display font-extrabold tracking-tight text-accent",
          initialsClassName ?? "text-5xl",
        )}
      >
        {initialsOf(member.name)}
      </span>
    </div>
  );
};

/** Build a dialable tel: link from a display phone number. */
const telHref = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return `tel:${digits.length === 10 ? `+1${digits}` : digits}`;
};

const ContactRow = ({ member }: { member: TeamMember }) => (
  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
    {member.phone && (
      <a
        href={telHref(member.phone)}
        className="inline-flex items-center gap-2 font-medium text-primary transition-colors hover:underline"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        {member.phone}
      </a>
    )}
    {member.email && (
      <a
        href={`mailto:${member.email}`}
        className="inline-flex items-center gap-2 font-medium text-primary transition-colors hover:underline"
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        {member.email}
      </a>
    )}
  </div>
);

/**
 * Meet the Team page.
 * Roster is data-driven from `src/lib/team.ts` so headshots and bios can be
 * added without touching the layout.
 */
const MeetTheTeam = () => {
  const featured = team.filter((member) => member.featured);
  const rest = team.filter((member) => !member.featured);

  return (
    <>
      <CompactHero
        eyebrow="Our Team"
        title="Meet the team behind your mortgage"
        subtitle="Home Base Mortgage Group is a local team — not a call center. The people you meet at the start are the same people who help you reach the closing table."
        bgImage={heroImg}
        bgAlt="A bright, modern mortgage office conference table with loan documents and no people"
        meta={{
          title: "Meet the Team — HB Mortgage Group",
          description:
            "Meet the local loan originators and team at Home Base Mortgage Group, serving homebuyers and homeowners across Maine and New Hampshire.",
          path: "/meet-the-team",
        }}
        primaryCta={{ label: "Talk With Our Team", to: "/contact-us" }}
        secondaryCta={{ label: "Start My Application", to: APPLY_URL }}
      />

      {/* ===================== FEATURED TEAM MEMBERS ===================== */}
      {featured.map((member) => (
        <section key={member.name} className="section">
          <div className="container-hb grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div className="order-1 w-full max-w-sm overflow-hidden rounded-[var(--radius)] border border-border shadow-lg">
              <div className="aspect-square w-full">
                <Monogram member={member} initialsClassName="text-7xl" />
              </div>
            </div>

            <div className="order-2">
              <span className="eyebrow">Leading the team</span>
              <h2 className="mt-3 h2">{member.name}</h2>
              <p className="mt-2 font-display text-lg font-semibold text-accent">
                {member.role}
              </p>
              {member.nmls && (
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                  NMLS #{member.nmls}
                </p>
              )}
              {member.bio && (
                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  {member.bio}
                </p>
              )}
              <ContactRow member={member} />
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button asChild variant="cta">
                  <Link to="/contact-us">
                    Talk with {member.name.split(" ")[0]}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/about-us">About HB</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ===================== TEAM GRID ===================== */}
      <section className="section bg-primary/5">
        <div className="container-hb">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Your team</span>
            <h2 className="mt-3 h2">People who know your file</h2>
            <p className="mt-3 lead">
              Loan originators and support staff who work directly with you
              &mdash; no handoff to someone you haven&rsquo;t met.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((member) => (
              <div
                key={member.name}
                className="surface-card flex flex-col overflow-hidden"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-primary/10">
                  <Monogram member={member} initialsClassName="text-6xl" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="h3">{member.name}</h3>
                  <p className="mt-1 font-display text-sm font-semibold text-accent">
                    {member.role}
                  </p>
                  {member.nmls && (
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      NMLS #{member.nmls}
                    </p>
                  )}
                  {member.bio && (
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {member.bio}
                    </p>
                  )}
                  <ContactRow member={member} />
                </div>
              </div>
            ))}
          </div>

          {/* Not-sure-who-to-ask band, full width under the roster */}
          <div className="mt-6 flex flex-col items-start gap-5 rounded-[var(--radius)] bg-primary p-7 text-primary-foreground sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-primary-foreground/10 text-accent">
                <Users className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="h3 text-primary-foreground">
                  Not sure who to ask for?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
                  Reach out and we&rsquo;ll point you to the right person on the
                  team &mdash; usually the same day.
                </p>
              </div>
            </div>
            <Button
              asChild
              variant="cta"
              className="flex-none border border-white"
            >
              <Link to="/contact-us">
                Contact the team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ===================== COMMUNITY BANNER ===================== */}
      <section className="section pb-0">
        <div className="container-hb">
          <a
            href={APPLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Start your online application with Home Base Mortgage Group (opens in a new tab)"
            className="group block overflow-hidden rounded-[var(--radius)] border border-border bg-card shadow-md transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <img
              src="https://vibe.filesafe.space/1788700173943534517/attachments/531ac1de-3371-46f6-a20d-c9309c092b1c.jpg"
              alt="Apply online with Home Base Mortgage Group — serving Maine and New Hampshire communities"
              className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
              loading="lazy"
            />
          </a>
        </div>
      </section>

      {/* ===================== CLOSING CTA ===================== */}
      <section className="section">
        <div className="container-hb">
          <div className="relative overflow-hidden rounded-[var(--radius)] bg-primary px-6 py-14 text-center text-primary-foreground shadow-lg sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(60% 60% at 80% 20%, hsl(var(--primary-glow)) 0%, transparent 65%)",
              }}
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="h2 text-primary-foreground">
                Let&rsquo;s find your next step home
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-primary-foreground/85">
                Have a question or ready to get started? Our team will help you
                understand the right next move &mdash; no pressure.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button asChild variant="cta" size="lg">
                  <Link to="/contact-us">
                    Talk with our team
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="onDarkOutline" size="lg">
                  <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                    Start my application
                  </a>
                </Button>
              </div>
              <p className="mt-6 text-sm text-primary-foreground/70">
                {company.legalName} &middot; NMLS #{company.nmls} &middot;{" "}
                {company.serviceArea}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MeetTheTeam;
