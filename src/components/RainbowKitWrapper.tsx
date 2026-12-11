"use client";

import { getDefaultWallets, RainbowKitProvider, lightTheme } from "@rainbow-me/rainbowkit";
import { WagmiProvider, createConfig, http } from "wagmi";
import { somniaTestnet, arcTestnet } from "@/config/chains";
import { sourceNetworks } from "@/config/sourceChains";
import type { ReactNode } from "react";
import "@rainbow-me/rainbowkit/styles.css";

const { connectors } = getDefaultWallets({
  appName: "ArcFlow",
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "367e7033f1d106ae8bdbbd60e7c478a9",
});

const config = createConfig({
  chains: [somniaTestnet, ...sourceNetworks.filter(({ chain }) => chain.id !== somniaTestnet.id).map(({ chain }) => chain), arcTestnet],
  connectors,
  transports: {
    [somniaTestnet.id]: http(process.env.NEXT_PUBLIC_SOMNIA_RPC_URL || "https://dream-rpc.somnia.network/"),
    [arcTestnet.id]: http(process.env.NEXT_PUBLIC_ARC_RPC_URL || "https://rpc.testnet.arc.network"),
    ...Object.fromEntries(sourceNetworks.filter(({ chain }) => chain.id !== somniaTestnet.id).map(({ chain, rpcUrl }) => [chain.id, http(rpcUrl)])),
  },
});

const baseWalletTheme = lightTheme({
  accentColor: "var(--primary)",
  accentColorForeground: "var(--on-primary)",
  borderRadius: "large",
  overlayBlur: "small",
});

const walletTheme = {
  ...baseWalletTheme,
  fonts: { body: "var(--font-body), system-ui, sans-serif" },
  colors: {
    ...baseWalletTheme.colors,
    actionButtonBorder: "var(--line)",
    actionButtonBorderMobile: "var(--line)",
    actionButtonSecondaryBackground: "var(--surface-soft)",
    closeButton: "var(--muted)",
    closeButtonBackground: "var(--surface-soft)",
    connectionIndicator: "var(--success)",
    error: "var(--danger)",
    generalBorder: "var(--line)",
    generalBorderDim: "var(--line)",
    menuItemBackground: "var(--surface-soft)",
    modalBackdrop: "color-mix(in oklab, var(--night) 45%, transparent)",
    modalBackground: "var(--surface)",
    modalBorder: "var(--line)",
    modalText: "var(--foreground)",
    modalTextDim: "var(--muted)",
    modalTextSecondary: "var(--muted)",
    profileAction: "var(--surface)",
    profileActionHover: "var(--surface-soft)",
    profileForeground: "var(--surface-raised)",
    selectedOptionBorder: "var(--control-line)",
    standby: "var(--pending)",
  },
};

export function RainbowKitWrapper({ children }: { children: ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <RainbowKitProvider theme={walletTheme} initialChain={somniaTestnet}>
        {children}
      </RainbowKitProvider>
    </WagmiProvider>
  );
}
