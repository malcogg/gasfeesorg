import { CopyButton } from "@/components/ui/copy-button";
import type { ChainNetworkInfo } from "@/content/chain-networks";

/** Flat network details for article heroes — spaced single row, full RPC, ghost copy icons. */
export function ChainRpcStrip({ network }: { network: ChainNetworkInfo }) {
  const rpc = network.publicRpcUrls[0];
  if (!rpc) return null;

  return (
    <section className="rd-rpc-strip" aria-label={`${network.name} network details`}>
      <div className="rd-rpc-strip-row">
        <div className="rd-rpc-field">
          <span className="rd-rpc-k">Chain ID</span>
          <code className="rd-rpc-v">{network.chainId}</code>
          <CopyButton value={String(network.chainId)} label="Copy chain ID" variant="icon" />
        </div>

        <span className="rd-rpc-divider" aria-hidden />

        <div className="rd-rpc-field rd-rpc-field-rpc">
          <span className="rd-rpc-k">RPC</span>
          <code className="rd-rpc-v rd-rpc-v-full">{rpc}</code>
          <CopyButton value={rpc} label="Copy RPC URL" variant="icon" />
        </div>

        <span className="rd-rpc-divider" aria-hidden />

        <div className="rd-rpc-field">
          <span className="rd-rpc-k">Symbol</span>
          <code className="rd-rpc-v">{network.symbol}</code>
        </div>

        <span className="rd-rpc-divider" aria-hidden />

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
