import Link from "next/link";
import { ArrowRight } from "lucide-react";

const exploreLinks = [
  { href: "/charts", label: "Live gas tracker" },
  { href: "/blockchains", label: "Blockchains" },
  { href: "/blog", label: "Guides" },
  { href: "/tools", label: "Tools" },
  { href: "/topics", label: "Topics" },
  { href: "/glossary", label: "Glossary" },
];

const trustLinks = [
  { href: "/methodology", label: "Methodology" },
  { href: "/editorial-policy", label: "Editorial policy" },
  { href: "/affiliate-disclosure", label: "Affiliate disclosure" },
  { href: "/about", label: "About" },
];

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/terms-of-service", label: "Terms" },
  { href: "/sitemap.xml", label: "Sitemap" },
];

export function RedesignFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="text-2xl leading-none tracking-[-0.04em] text-foreground"
              aria-label="gasfees.org home"
            >
              <span className="font-extrabold">gasfees</span>
              <span className="font-bold">.org</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
              Blockchain transaction cost intelligence — live fees, estimates, and practical guides.
            </p>
            <Link
              href="/charts"
              className="mt-6 inline-flex items-center gap-2 rounded-[12px] bg-foreground px-4 py-2.5 text-sm font-semibold text-background transition duration-[var(--rd-dur-micro)] hover:opacity-90"
              data-cta="footer_tracker"
            >
              Open live tracker
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div>
            <p className="font-mono text-[0.65rem] font-semibold tracking-[0.18em] text-muted uppercase">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-foreground/85 hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[0.65rem] font-semibold tracking-[0.18em] text-muted uppercase">
              Trust
            </p>
            <ul className="mt-4 space-y-2.5">
              {trustLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-foreground/85 hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[0.65rem] font-semibold tracking-[0.18em] text-muted uppercase">
              Legal
            </p>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-foreground/85 hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} gasfees.org · Informational only — not financial advice.</p>
          <p>
            Some links may be affiliates.{" "}
            <Link href="/affiliate-disclosure" className="underline underline-offset-4 hover:text-foreground">
              See disclosure
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
