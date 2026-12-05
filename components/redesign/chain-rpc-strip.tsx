import { CopyButton } from "@/components/ui/copy-button";
import type { ChainNetworkInfo } from "@/content/chain-networks";

/** Compact network pill for article heroes (bottom-right). */
export function ChainRpcStrip({ network }: { network: ChainNetworkInfo }) {
  const rpc = network.publicRpcUrls[0];
  if (!rpc) return null;

  return (
    <section className="rd-rpc-pill" aria-label={`${network.name} network details`}>
      <div className="rd-rpc-pill-row">
        <div className="rd-rpc-pill-field">
          <span className="rd-rpc-k">Chain ID</span>
          <code className="rd-rpc-v">{network.chainId}</code>
          <CopyButton value={String(network.chainId)} label="Copy chain ID" variant="icon" />
        </div>
        <div className="rd-rpc-pill-field rd-rpc-pill-field-rpc">
          <span className="rd-rpc-k">RPC</span>
          <code className="rd-rpc-v rd-rpc-v-ellipsis" title={rpc}>
            {rpc}
          </code>
          <CopyButton value={rpc} label="Copy RPC URL" variant="icon" />
        </div>
        <div className="rd-rpc-pill-field">
          <span className="rd-rpc-k">Symbol</span>
          <code className="rd-rpc-v">{network.symbol}</code>
        </div>
        <a
          href={network.explorerUrl}
          className="rd-rpc-explorer"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explorer
        </a>
      </div>
      <p className="rd-rpc-note">
        Public RPC for wallets — paste into MetaMask / Rabby. Prefer your own keyed endpoint for heavy
        use.
      </p>
    </section>
  );
}
