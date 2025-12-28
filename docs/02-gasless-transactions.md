# Tutorial 2: Implementing Gasless Transactions ⛽

> Learn how to send transactions on Solana without users needing any SOL for gas fees.

## Overview

**Gasless transactions** (also called meta-transactions or sponsored transactions) allow users to interact with Solana without holding SOL. The Lazorkit **Paymaster** pays all transaction fees on behalf of your users.

---

## How It Works

```
┌──────────┐     ┌──────────────┐     ┌────────────┐     ┌─────────┐
│   User   │────▶│  Your App    │────▶│  Paymaster │────▶│  Solana │
│ (Passkey)│     │  (Frontend)  │     │  (Sponsor) │     │ Cluster │
└──────────┘     └──────────────┘     └────────────┘     └─────────┘
     │                  │                    │                │
     │ 1. Sign intent   │                    │                │
     │─────────────────▶│                    │                │
     │                  │ 2. Send signed tx  │                │
     │                  │───────────────────▶│                │
     │                  │                    │ 3. Pay gas +   │
     │                  │                    │    Submit      │
     │                  │                    │───────────────▶│
     │                  │                    │                │
     │                  │ 4. Return signature│                │
     │                  │◀───────────────────│◀───────────────│
```

---

## Prerequisites

- Completed [Tutorial 1: Passkey Authentication](./01-setup-passkey.md)
- User is connected via passkey

---

## Step 1: Use the signAndSendTransaction Hook

The `useWallet` hook provides `signAndSendTransaction` for gasless transactions:

```tsx
import { useWallet } from "@lazorkit/wallet";
import { SystemProgram } from "@solana/web3.js";

function TransactionButton() {
  const { signAndSendTransaction, smartWalletPubkey, isConnected } =
    useWallet();

  const handleTransaction = async () => {
    if (!isConnected || !smartWalletPubkey) return;

    try {
      // Create any Solana instruction
      const instruction = SystemProgram.transfer({
        fromPubkey: smartWalletPubkey,
        toPubkey: smartWalletPubkey, // Self-transfer for demo
        lamports: 0,
      });

      // Sign with passkey and send via paymaster
      const signature = await signAndSendTransaction({
        instructions: [instruction],
      });

      console.log("Transaction confirmed:", signature);
      // View on Solscan: https://solscan.io/tx/${signature}?cluster=devnet
    } catch (error) {
      console.error("Transaction failed:", error);
    }
  };

  if (!isConnected) return null;

  return <button onClick={handleTransaction}>Send Transaction</button>;
}
```

---

## Step 2: Build a Complete Transaction Component

Here's a production-ready component with loading states and error handling:

```tsx
"use client";

import { useState } from "react";
import { useWallet } from "@lazorkit/wallet";
import { SystemProgram } from "@solana/web3.js";

type Status = "idle" | "signing" | "sending" | "confirmed" | "error";

export function GaslessTransaction() {
  const { isConnected, smartWalletPubkey, signAndSendTransaction } =
    useWallet();
  const [status, setStatus] = useState<Status>("idle");
  const [txHash, setTxHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTransaction = async () => {
    if (!isConnected || !smartWalletPubkey) return;

    try {
      setStatus("signing");
      setError(null);

      const instruction = SystemProgram.transfer({
        fromPubkey: smartWalletPubkey,
        toPubkey: smartWalletPubkey,
        lamports: 0,
      });

      setStatus("sending");

      const signature = await signAndSendTransaction({
        instructions: [instruction],
      });

      setStatus("confirmed");
      setTxHash(signature);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Transaction failed");
      setStatus("error");
    }
  };

  if (!isConnected) return null;

  return (
    <div>
      <button
        onClick={handleTransaction}
        disabled={status === "signing" || status === "sending"}
      >
        {status === "idle" && "Send Gasless TX"}
        {status === "signing" && "Waiting for Passkey..."}
        {status === "sending" && "Submitting to Solana..."}
        {status === "confirmed" && "Success!"}
        {status === "error" && "Try Again"}
      </button>

      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {txHash && (
        <a
          href={`https://solscan.io/tx/${txHash}?cluster=devnet`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on Solscan →
        </a>
      )}
    </div>
  );
}
```

---

## Transaction Options

The `signAndSendTransaction` method accepts optional configuration:

```tsx
const signature = await signAndSendTransaction({
  instructions: [instruction],
  transactionOptions: {
    // Pay gas in USDC instead of SOL (if supported)
    feeToken: "USDC",

    // Increase compute budget for complex transactions
    computeUnitLimit: 500_000,

    // Specify cluster for simulation
    clusterSimulation: "devnet",
  },
});
```

---

## Common Errors & Solutions

### "Signing failed"

**Cause**: WebAuthn authentication failed  
**Fix**:

- Use Chrome/Safari (Firefox has limited support)
- Disconnect and reconnect with a fresh passkey
- On Linux, use official Google Chrome

### "Signing timed out"

**Cause**: User didn't complete biometric prompt in time  
**Fix**: Click the button again and complete the auth quickly

### "Transaction simulation failed"

**Cause**: The instruction is invalid  
**Fix**: Check your instruction parameters and account keys

---

## Best Practices

1. **Always show loading states** — Gasless transactions have an extra network hop
2. **Handle all error cases** — Display user-friendly messages
3. **Link to block explorer** — Let users verify their transactions
4. **Test on Devnet first** — The paymaster only sponsors Devnet transactions

---

## What You Can Build

With gasless transactions, you can create:

- 🎮 **Gaming apps** — Players don't need crypto to play
- 🖼️ **NFT minting** — Free mints with sponsored gas
- 💸 **USDC payments** — Send stablecoins without SOL
- 🗳️ **Voting systems** — Zero-friction governance
- 🎁 **Airdrops** — Users claim without fees

---

## Summary

| Traditional Flow       | Gasless Flow           |
| ---------------------- | ---------------------- |
| User needs SOL for gas | No SOL needed          |
| User pays fees         | Paymaster pays fees    |
| Complex onboarding     | One-click transactions |
| High friction          | Seamless UX            |

---

## Resources

- [Lazorkit Documentation](https://docs.lazorkit.com/)
- [Solana Web3.js Reference](https://solana-labs.github.io/solana-web3.js/)
- [Solscan (Devnet)](https://solscan.io/?cluster=devnet)
