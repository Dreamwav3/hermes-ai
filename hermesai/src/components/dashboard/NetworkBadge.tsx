"use client";

import { useChainId } from "wagmi";

const CHAIN_NAMES: Record<number, string> = {
  1: "MAINNET",
  10: "OPTIMISM",
  137: "POLYGON",
  8453: "BASE",
  42161: "ARBITRUM",
};

export default function NetworkBadge() {
  const chainId = useChainId();
  const name = CHAIN_NAMES[chainId] ?? `CHAIN_${chainId}`;
  return <>{name}</>;
}
