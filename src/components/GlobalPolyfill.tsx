"use client";

import { Buffer } from "buffer";

// Polyfill Node.js globals required by @lazorkit/wallet SDK
if (typeof window !== "undefined") {
  // Global polyfill
  if (!(window as unknown as Record<string, unknown>).global) {
    (window as unknown as Record<string, unknown>).global = window;
  }
  // Buffer polyfill (required by Solana web3.js and Anchor)
  if (!(window as unknown as Record<string, unknown>).Buffer) {
    (window as unknown as Record<string, unknown>).Buffer = Buffer;
  }
}

export function GlobalPolyfill() {
  return null;
}

