import { PageShell } from "@/components/page-shell";
import { BlockchainIndex } from "@/components/redesign/blockchain-index";
import { blockchains } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Blockchains",
  description: "Compare blockchain gas fee models, native fee tokens, and related guides.",
  path: "/blockchains",
});

export default function BlockchainsPage() {
  return (
    <PageShell className="max-w-3xl md:py-14">
      <BlockchainIndex chains={blockchains} />
    </PageShell>
  );
}
