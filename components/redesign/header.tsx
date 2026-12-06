"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/redesign/theme-toggle";

/** Step 1: same destinations as legacy nav (no new vertical URLs yet). */
const navGroups = [
  {
    label: "Track",
    items: [{ href: "/charts", label: "Gas tracker" }],
  },
  {
    label: "Chains",
    items: [
      { href: "/blockchains", label: "Blockchains" },
      { href: "/topics/layer-2-rollups", label: "Layer 2 topic" },
    ],
  },
  {
    label: "Learn",
    items: [
      { href: "/blog", label: "Blog" },
      { href: "/topics", label: "Topics" },
      { href: "/glossary", label: "Glossary" },
    ],
  },
  {
    label: "Tools",
    items: [
      { href: "/tools", label: "Tools" },
      { href: "/tools/aptos-gas-fee-calculator", label: "Aptos calculator" },
      { href: "/search", label: "Search" },
    ],
  },
];

export function RedesignHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 rd-glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link
          href="/"
          className="text-[1.05rem] leading-none tracking-[-0.03em] text-foreground sm:text-lg"
          aria-label="gasfees.org home"
        >
          <span className="font-extrabold">gasfees</span>
          <span className="font-bold">.org</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navGroups.map((group) => (
            <div key={group.label} className="group relative">
              <button
                type="button"
                className="rounded-[12px] px-3 py-2 text-sm text-muted transition hover:bg-surface-alt hover:text-foreground"
              >
                {group.label}
              </button>
              <div className="invisible absolute left-0 top-full z-50 min-w-52 translate-y-1 rounded-[16px] border border-line bg-surface p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-[12px] px-3 py-2 text-sm text-muted hover:bg-surface-alt hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/search"
            className="hidden rounded-[12px] border border-line bg-surface px-3 py-2 text-sm font-medium text-foreground sm:inline-flex"
          >
            Search
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-line bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="rd-mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="rd-mobile-nav" className="border-t border-line bg-surface px-5 py-4 lg:hidden">
          <div className="grid gap-4">
            {navGroups.map((group) => (
              <div key={group.label}>
                <p className="font-mono text-[0.65rem] font-semibold tracking-[0.18em] text-muted uppercase">
                  {group.label}
                </p>
                <div className="mt-2 grid gap-1">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-[12px] px-3 py-2 text-sm text-foreground hover:bg-surface-alt"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
