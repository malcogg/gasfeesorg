import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Calculator,
  ChartColumn,
  Layers,
  Receipt,
  Wallet,
} from "lucide-react";
import { ContentCard } from "@/components/content-card";
import { LiveGasWidget } from "@/components/redesign/live-gas-widget";
import { ProductStage } from "@/components/redesign/product-stage";
import { Reveal } from "@/components/redesign/reveal";
import { TickerBar } from "@/components/redesign/ticker-bar";
import { SearchBox } from "@/components/search-box";
import { blockchains, indexablePosts, topics, tools } from "@/lib/content";

const SEARCH_CHIPS = ["Ethereum", "Aptos", "Base", "Arbitrum", "Cheapest transfers", "Reduce gas fees"];

const NOW = [
  {
    title: "Live multi-chain tracker",
    body: "Watch average fees and send costs across major EVM networks, refreshed on a short interval.",
    href: "/charts",
    icon: ChartColumn,
    status: "Live now",
  },
  {
    title: "Chain explainers",
    body: "Fee models, hubs, and guides that answer what a transaction actually costs on each chain.",
    href: "/blockchains",
    icon: Layers,
    status: "Live now",
  },
  {
    title: "Cost calculators",
    body: "Educational estimators — starting with Aptos — so you can sanity-check a spend before you sign.",
    href: "/tools",
    icon: Calculator,
    status: "Live now",
  },
  {
    title: "Practical guides",
    body: "Searchable articles on reducing fees, bridging, L2s, and when waiting is cheaper than rushing.",
    href: "/blog",
    icon: BookOpen,
    status: "Live now",
  },
] as const;

const STEPS = [
  {
    step: "01",
    title: "Check live fees",
    body: "Open the tracker or homepage widget. See gwei and USD send costs before you broadcast.",
  },
  {
    step: "02",
    title: "Compare your options",
    body: "Look across L1 and L2 hubs. Same action can cost cents on one network and dollars on another.",
  },
  {
    step: "03",
    title: "Act with context",
    body: "Use guides, calculators, and clear estimates — labeled as estimates — then choose when and where to transact.",
  },
] as const;

const FUTURE = [
  {
    title: "Wallets that fit the fee",
    body: "Honest wallet recommendations for cheap sends, hardware security, and L2-first workflows.",
    href: "/charts",
    icon: Wallet,
    status: "Coming next",
  },
  {
    title: "Bridge cost clarity",
    body: "Side-by-side bridge paths with estimated gas assumptions — never invented quotes.",
    href: "/topics",
    icon: ArrowLeftRight,
    status: "Coming next",
  },
  {
    title: "Tax tools for real activity",
    body: "Help readers turn fee-aware trading into clean records without fake star ratings.",
    href: "/tools",
    icon: Receipt,
    status: "On the roadmap",
  },
] as const;

export function RedesignHomePage() {
  const featuredPosts = indexablePosts.slice(0, 3);
  const featuredChains = blockchains.slice(0, 6);

  return (
    <>
      <TickerBar />

      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 rd-hero-glow" aria-hidden />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] rd-hero-pulse lg:block" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(280px,30%)] lg:items-center lg:gap-10 lg:py-16">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1.5">
              <span className="rd-live-dot" aria-hidden />
              <p className="font-mono text-[0.65rem] font-semibold tracking-[0.28em] text-muted uppercase">
                Live fee intel
              </p>
            </div>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.05em] text-foreground sm:text-5xl md:text-6xl">
              Search crypto gas fees before you spend them.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              Clear guides, chain explainers, calculators, and tracker pages for understanding transaction costs
              across major blockchains.
            </p>

            <div className="mt-8 w-full max-w-xl">
              <SearchBox large />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {SEARCH_CHIPS.map((chip) => (
                <Link
                  key={chip}
                  href={`/search?q=${encodeURIComponent(chip)}`}
                  className="rounded-full border border-line bg-surface/70 px-4 py-2 text-sm text-muted transition duration-[var(--rd-dur-micro)] hover:-translate-y-0.5 hover:border-foreground hover:text-foreground"
                >
                  {chip}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/charts"
                className="inline-flex items-center gap-2 rounded-[12px] bg-foreground px-5 py-3 text-sm font-semibold text-background transition duration-[var(--rd-dur-micro)] hover:opacity-90 active:translate-y-px"
                data-cta="home_tracker"
              >
                Open live gas tracker
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tools/aptos-gas-fee-calculator"
                className="rounded-[12px] border border-line bg-surface px-5 py-3 text-sm font-semibold text-foreground transition duration-[var(--rd-dur-micro)] hover:border-foreground active:translate-y-px"
                data-cta="home_aptos_calculator"
              >
                Aptos calculator
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:justify-self-stretch">
            <LiveGasWidget />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.28em] text-muted uppercase">Product</p>
            <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.04em] text-foreground md:text-4xl">
              One place to see what a transaction costs — right now.
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-muted">
              GasFees.org is becoming a fee operating system: live numbers first, then the guides and tools that help
              you act on them. The tracker below is live data, not a mock.
            </p>
            <Link
              href="/charts"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
              data-cta="home_product_tracker"
            >
              Explore the full tracker
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delayMs={120}>
            <ProductStage />
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.28em] text-muted uppercase">What we do now</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.04em] text-foreground md:text-4xl">
              Shipping the fee stack readers already use.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {NOW.map((item, index) => (
              <Reveal key={item.title} delayMs={index * 80} as="article">
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-[16px] border border-line bg-surface p-6 transition hover:border-foreground"
                >
                  <div className="flex items-start justify-between gap-3">
                    <item.icon className="h-5 w-5 text-foreground" aria-hidden />
                    <span className="font-mono text-[0.65rem] tracking-[0.14em] text-[color:var(--accent-cyan)] uppercase">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-muted">{item.body}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                    Open
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.28em] text-muted uppercase">How it works</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.04em] text-foreground md:text-4xl">
              Three moves before you pay the network.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <Reveal key={step.step} delayMs={index * 100}>
                <div className="border-t border-foreground/20 pt-6">
                  <p className="font-mono text-sm tracking-[0.2em] text-muted">{step.step}</p>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.28em] text-muted uppercase">What&apos;s next</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.04em] text-foreground md:text-4xl">
              Expanding from fees into the full transaction journey.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              Next: wallets, bridges, exchanges, and tax tools — always with disclosures, never with invented ratings
              or prices. Live product pages stay indexable; new verticals ship carefully.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {FUTURE.map((item, index) => (
              <Reveal key={item.title} delayMs={index * 90}>
                <div className="rd-card flex h-full flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <item.icon className="h-5 w-5 text-foreground" aria-hidden />
                    <span className="font-mono text-[0.65rem] tracking-[0.14em] text-muted uppercase">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-muted">{item.body}</p>
                  <Link
                    href={item.href}
                    className="mt-5 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    Related reading
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.28em] text-muted uppercase">Tools</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground">Start with a calculator.</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {tools.map((tool, index) => (
              <Reveal key={tool.slug} delayMs={index * 80}>
                <ContentCard eyebrow={tool.status} title={tool.name} excerpt={tool.description} href={tool.href} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.28em] text-muted uppercase">Featured guides</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.04em] text-foreground">
              Start with the pages that answer real transaction questions.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              The information architecture favors search, reading, and internal discovery over noisy archive pages.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {featuredPosts.map((post, index) => (
              <Reveal key={post.slug} delayMs={index * 80}>
                <ContentCard
                  eyebrow={post.categories[0] ?? "Guide"}
                  title={post.title}
                  excerpt={post.excerpt}
                  href={`/${post.slug}`}
                  image={post.image}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.28em] text-muted uppercase">Blockchains</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground">
              Compare gas fee models by chain.
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featuredChains.map((chain, index) => (
              <Reveal key={chain.slug} delayMs={index * 50}>
                <Link
                  href={`/blockchains/${chain.slug}`}
                  className="block rounded-[16px] border border-line bg-background p-5 transition hover:border-foreground"
                >
                  <p className="font-semibold text-foreground">{chain.name}</p>
                  <p className="mt-2 text-sm text-muted">{chain.feeModel}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2">
            {topics.map((topic) => (
              <Link
                key={topic.slug}
                href={`/topics/${topic.slug}`}
                className="text-sm font-medium text-foreground underline underline-offset-4"
              >
                {topic.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.28em] text-muted uppercase">Trust</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
              Estimates stay labeled. Partnerships stay disclosed.
            </h2>
          </Reveal>
          <Reveal delayMs={80}>
            <div className="flex flex-wrap gap-3">
              <Link href="/methodology" className="rounded-[12px] border border-line px-4 py-2 text-sm font-medium">
                Methodology
              </Link>
              <Link href="/editorial-policy" className="rounded-[12px] border border-line px-4 py-2 text-sm font-medium">
                Editorial policy
              </Link>
              <Link
                href="/affiliate-disclosure"
                className="rounded-[12px] border border-line px-4 py-2 text-sm font-medium"
              >
                Affiliate disclosure
              </Link>
              <Link href="/about" className="rounded-[12px] border border-line px-4 py-2 text-sm font-medium">
                About
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-foreground text-background">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 py-16 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.28em] text-background/60 uppercase">
              Stay fee-aware
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
              Check the network before the network charges you.
            </h2>
          </Reveal>
          <Reveal delayMs={100}>
            <Link
              href="/charts"
              className="inline-flex items-center gap-2 rounded-[12px] bg-background px-5 py-3 text-sm font-semibold text-foreground transition hover:opacity-90"
              data-cta="home_final_tracker"
            >
              Open live gas tracker
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
