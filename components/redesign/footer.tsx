import Link from "next/link";

const trustLinks = [
  { href: "/methodology", label: "Methodology" },
  { href: "/editorial-policy", label: "Editorial policy" },
  { href: "/affiliate-disclosure", label: "Affiliate disclosure" },
  { href: "/about", label: "About" },
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/terms-of-service", label: "Terms" },
  { href: "/sitemap.xml", label: "Sitemap" },
];

export function RedesignFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-lg leading-none tracking-[-0.03em] text-foreground">
            <span className="font-extrabold">gasfees</span>
            <span className="font-bold">.org</span>
          </p>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted">
            Blockchain transaction cost intelligence — live fees, estimates, and practical guides.
          </p>
        </div>
        <div className="flex flex-wrap content-start gap-x-4 gap-y-2 text-sm text-muted md:justify-end">
          {trustLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-t border-line px-5 py-4 text-center text-xs text-muted">
        Informational only — not financial advice. Some links may be affiliates; see affiliate disclosure.
      </div>
    </footer>
  );
}
