# Tutorial 1: Setting Up Passkey Authentication 🔑

> Learn how to integrate Lazorkit SDK for biometric passkey login in your Solana app.

## Overview

Passkeys replace traditional seed phrases with **biometric authentication** (Face ID, Touch ID, Windows Hello). Users authenticate with their device's secure enclave — no passwords, no extensions needed.

---

## Prerequisites

- Node.js 18+
- Next.js 14+ project
- A browser with WebAuthn support (Chrome, Safari, Edge)

---

## Step 1: Install Dependencies

```bash
npm install @lazorkit/wallet @coral-xyz/anchor @solana/web3.js buffer
```

---

## Step 2: Set Up Polyfills

The Lazorkit SDK requires Node.js globals (`Buffer`, `global`) in the browser.

Create `src/components/GlobalPolyfill.tsx`:

```tsx
"use client";

import { Buffer } from "buffer";

if (typeof window !== "undefined") {
  // Global polyfill
  if (!(window as unknown as Record<string, unknown>).global) {
    (window as unknown as Record<string, unknown>).global = window;
  }
  // Buffer polyfill
  if (!(window as unknown as Record<string, unknown>).Buffer) {
    (window as unknown as Record<string, unknown>).Buffer = Buffer;
  }
}

export function GlobalPolyfill() {
  return null;
}
```

---

## Step 3: Create the Provider

Create `src/components/lazorkit/LazorkitProvider.tsx`:

```tsx
"use client";

import { LazorkitProvider } from "@lazorkit/wallet";
import { ReactNode, memo, useEffect, useState } from "react";

const CONFIG = {
  RPC_URL: "https://api.devnet.solana.com",
  PORTAL_URL: "https://portal.lazor.sh",
  PAYMASTER: {
    paymasterUrl: "https://kora.devnet.lazorkit.com",
  },
};

const StableLazorkitProvider = memo(function StableLazorkitProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <LazorkitProvider
      rpcUrl={CONFIG.RPC_URL}
      portalUrl={CONFIG.PORTAL_URL}
      paymasterConfig={CONFIG.PAYMASTER}
    >
      {children}
    </LazorkitProvider>
  );
});

export function LazorProvider({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!isReady) {
    return <>{children}</>;
  }

  return <StableLazorkitProvider>{children}</StableLazorkitProvider>;
}
```

> **Important**: All three props (`rpcUrl`, `portalUrl`, `paymasterConfig`) are required to prevent SDK initialization issues.

---

## Step 4: Wrap Your App

Update `src/app/layout.tsx`:

```tsx
import dynamic from "next/dynamic";
import { GlobalPolyfill } from "@/components/GlobalPolyfill";

const LazorProvider = dynamic(
  () =>
    import("@/components/lazorkit/LazorkitProvider").then(
      (mod) => mod.LazorProvider
    ),
  { ssr: false }
);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <GlobalPolyfill />
        <LazorProvider>{children}</LazorProvider>
      </body>
    </html>
  );
}
```

> **Note**: Using `dynamic` with `ssr: false` prevents hydration issues with the Lazorkit SDK.

---

## Step 5: Create the Login Button

Create `src/components/auth/PasskeyLogin.tsx`:

```tsx
"use client";

import { useWallet } from "@lazorkit/wallet";

export function PasskeyLogin() {
  const { isConnected, isConnecting, connect, disconnect, smartWalletPubkey } =
    useWallet();

  if (isConnected && smartWalletPubkey) {
    return (
      <div>
        <span>
          Connected: {smartWalletPubkey.toBase58().slice(0, 4)}...
          {smartWalletPubkey.toBase58().slice(-4)}
        </span>
        <button onClick={() => disconnect()}>Disconnect</button>
      </div>
    );
  }

  return (
    <button onClick={() => connect()} disabled={isConnecting}>
      {isConnecting ? "Verifying..." : "Sign in with Passkey"}
    </button>
  );
}
```

---

## How It Works

1. **User clicks "Sign in with Passkey"**
2. **Lazorkit Portal opens** — Handles WebAuthn registration/authentication
3. **User authenticates** — Via Face ID, Touch ID, or security key
4. **Smart Wallet is created/loaded** — An on-chain PDA tied to the passkey
5. **`smartWalletPubkey` is available** — Use it for transactions

---

## Key Benefits

| Traditional Wallet       | Passkey Wallet             |
| ------------------------ | -------------------------- |
| Seed phrase required     | No seed phrase             |
| Browser extension needed | Works in any browser       |
| Complex onboarding       | 1-tap biometric login      |
| Easy to lose access      | Backed up to iCloud/Google |

---

## Next Steps

Now that users can authenticate, learn how to send gasless transactions:

➡️ [Tutorial 2: Implementing Gasless Transactions](./02-gasless-transactions.md)
