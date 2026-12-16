import { Link } from "react-router-dom";
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  Lock,
  FileCheck2,
  FolderOpen,
  CheckCircle2,
  AlertTriangle,
  IdCard,
  Wallet,
  ReceiptText,
  Landmark,
  FileSignature,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { company, APPLY_URL } from "@/lib/nav";
import { CompactHero } from "@/components/CompactHero";

const HERO_IMG =
  "https://vibe.filesafe.space/1788700173943534517/assets/1346d1bc-15cf-4cb1-97bc-e17ceb8ba506.png";

/**
 * Uploads Page (`/uploads`).
 * Explains that secure document upload is available inside the HB online
 * application (Blink Mortgage) — the site itself does not accept file uploads.
 */
export const Uploads = () => {
  const benefits = [
    {
      icon: Lock,
      title: "Encrypted in transit",
      body: "Documents are sent through the application portal's encrypted connection, not as an email attachment.",
    },
    {
      icon: FolderOpen,
      title: "One place for everything",
      body: "Your loan officer and processor see each file in your loan record, so nothing gets lost in an inbox.",
    },
    {
      icon: FileCheck2,
      title: "Fewer back-and-forth emails",
      body: "Upload once and we can review it, request a clearer copy if needed, and keep your file moving.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Open the online application",
      body: "Start the secure application to create your loan file with HB Mortgage Group.",
    },
    {
      step: "02",
      title: "Set up your secure account",
      body: "You'll create a login for the application portal. Only you and your HB team can access your file.",
    },
    {
      step: "03",
      title: "Upload your documents",
      body: "Inside the portal, upload each document we request. You can add files any time as your loan moves forward.",
    },
  ];

  const documents = [
    { icon: IdCard, label: "Photo ID for each borrower" },
    { icon: Wallet, label: "Pay stubs — most recent 30 days" },
    { icon: ReceiptText, label: "W-2s and tax returns — last 2 years" },
    { icon: Landmark, label: "Bank and retirement statements — last 2 months" },
    { icon: FileSignature, label: "Signed purchase and sales agreement" },
    { icon: Home, label: "Homeowner's insurance declaration page" },
  ];

  return (
    <>
      <CompactHero
        eyebrow="Secure Uploads"
        title="Send us your documents securely"
        subtitle="To protect your personal information, we don't accept tax returns, pay stubs, or bank statements by email. Secure document upload is built into our online application."
        bgImage={HERO_IMG}
        bgAlt="A laptop on a tidy desk showing a secure document upload screen beside a folder of mortgage paperwork"
        meta={{
          title: "Secure Document Upload — Send Mortgage Documents Safely",
          description:
            "Upload pay stubs, tax returns, bank statements, and other mortgage documents securely through the HB Mortgage Group online application portal. Please don't email sensitive documents.",
          path: "/uploads",
        }}
        primaryCta={{ label: "Start Secure Upload", to: APPLY_URL }}
        secondaryCta={{ label: "Talk With Our Team", to: "/contact-us" }}
      />

      {/* ===================== WHY UPLOAD SECURELY ===================== */}
      <section className="section">
        <div className="container-hb">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Safe Document Handling</span>
            <h2 className="mt-3 h2">Why we use a secure portal</h2>
            <p className="mt-3 lead">
              Mortgage paperwork includes your Social Security number, income,
              and account details. That information belongs in a protected loan
              file &mdash; not in an email thread.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, body }) => (
              <div key={title} className="surface-card flex flex-col p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 h3">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section className="section bg-primary/5">
        <div className="container-hb">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">How It Works</span>
            <h2 className="mt-3 h2">Three steps to upload</h2>
            <p className="mt-3 lead">
              Secure upload is part of the application, so there is nothing
              extra to sign up for.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map(({ step, title, body }) => (
              <div
                key={step}
                className="surface-card relative flex flex-col p-7"
              >
                <span className="font-display text-4xl font-extrabold text-primary/15">
                  {step}
                </span>
                <h3 className="mt-3 h3">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button asChild variant="cta" size="lg">
              <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                Start Secure Upload
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* ===================== DOCUMENTS ===================== */}
      <section className="section">
        <div className="container-hb">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="eyebrow">What To Have Ready</span>
              <h2 className="mt-3 h2">Documents we may ask you to upload</h2>
              <p className="mt-3 lead">
                Your exact list depends on your loan program and how you are
                paid. These are the most common items.
              </p>
            </div>

            <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {documents.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-start gap-3 rounded-[var(--radius)] border border-border bg-card p-4"
                >
                  <div className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-medium leading-relaxed text-foreground">
                    {label}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-start gap-3 rounded-[var(--radius)] border border-border bg-muted/40 p-5 text-sm text-muted-foreground">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 flex-none text-accent"
                aria-hidden="true"
              />
              <p>
                <strong>Already working with us?</strong> Ask your loan officer
                for a secure upload link, or call{" "}
                <a href={company.phoneHref} className="font-semibold underline">
                  {company.phone}
                </a>{" "}
                and we&rsquo;ll walk you through it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== PLEASE DON'T EMAIL ===================== */}
      <section className="section-sm">
        <div className="container-hb">
          <div className="mx-auto flex max-w-3xl items-start gap-3 rounded-[var(--radius)] border border-border bg-card p-5 text-sm text-muted-foreground">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 flex-none text-cta"
              aria-hidden="true"
            />
            <p>
              <strong className="text-foreground">
                Please don&rsquo;t email sensitive documents.
              </strong>{" "}
              Standard email is not a secure way to send tax returns, pay stubs,
              bank statements, or anything showing your Social Security number.
              Use the secure application portal instead &mdash; or call us and
              we&rsquo;ll help you get your file uploaded safely.
            </p>
          </div>
        </div>
      </section>

      {/* ===================== CLOSING CTA ===================== */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container-hb text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="h2 text-primary-foreground">
              Ready to send your documents?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-primary-foreground/85">
              Start the secure application and upload everything in one place.
              We&rsquo;ll confirm what we received and what&rsquo;s still
              needed.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button
                asChild
                variant="cta"
                size="lg"
                className="border border-white shadow-md hover:border-white"
              >
                <a href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                  Start Secure Upload
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="onDarkOutline" size="lg">
                <a href={company.phoneHref}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {company.phone}
                </a>
              </Button>
            </div>
            <p className="mt-6 text-sm text-primary-foreground/75">
              Prefer to talk it through first?{" "}
              <Link to="/contact-us" className="font-semibold underline">
                Send us a message
              </Link>{" "}
              and we&rsquo;ll reply with next steps.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Uploads;
