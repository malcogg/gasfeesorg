import Image from "next/image";

const CHAIN_ICONS: Record<number, { src: string; alt: string }> = {
  1: { src: "/chains/ethereum.svg", alt: "Ethereum" },
  8453: { src: "/chains/base.svg", alt: "Base" },
  42161: { src: "/chains/arbitrum.svg", alt: "Arbitrum" },
  10: { src: "/chains/optimism.svg", alt: "Optimism" },
  137: { src: "/chains/polygon.svg", alt: "Polygon" },
};

export function ChainIcon({
  chainId,
  size = 16,
  className = "",
}: {
  chainId: number;
  size?: number;
  className?: string;
}) {
  const icon = CHAIN_ICONS[chainId] ?? {
    src: "/chains/_fallback.svg",
    alt: "Chain",
  };

  return (
    <Image
      src={icon.src}
      alt=""
      width={size}
      height={size}
      className={`rd-chain-icon ${className}`.trim()}
      aria-hidden
      unoptimized
    />
  );
}

export function chainIconAlt(chainId: number) {
  return CHAIN_ICONS[chainId]?.alt ?? "Chain";
}
