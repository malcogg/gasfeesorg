import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PageShell } from "@/components/page-shell";
import { BlockchainHub } from "@/components/redesign/blockchain-hub";
import { blockchains, getBlockchain, postsForBlockchain } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/seo/schema";

export function generateStaticParams() {
  return blockchains.map((blockchain) => ({ slug: blockchain.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blockchain = getBlockchain(slug);
  if (!blockchain) return {};
  return buildMetadata({
    title: `${blockchain.name} Gas Fees`,
    description: blockchain.summary,
    path: `/blockchains/${blockchain.slug}`,
  });
}

export default async function BlockchainPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blockchain = getBlockchain(slug);
  if (!blockchain) notFound();
  const relatedPosts = postsForBlockchain(blockchain.slug);

  return (
    <PageShell className="max-w-3xl md:py-14">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Blockchains", href: "/blockchains" },
          { name: blockchain.name, href: `/blockchains/${blockchain.slug}` },
        ])}
      />
      <JsonLd
        data={faqSchema([
          { question: `How are ${blockchain.name} gas fees paid?`, answer: blockchain.feeModel },
          { question: `What type of chain is ${blockchain.name}?`, answer: blockchain.chainType },
        ])}
      />
      <BlockchainHub blockchain={blockchain} posts={relatedPosts} />
    </PageShell>
  );
}
