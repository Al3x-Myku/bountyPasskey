"use client";

import { useWallet } from "@lazorkit/wallet";
import { Loader2, Fingerprint } from "lucide-react";
import { cn } from "@/lib/utils";

export function PasskeyLogin({ className }: { className?: string }) {
  const { isConnected, isConnecting, connect, disconnect, smartWalletPubkey } = useWallet();

  if (isConnected && smartWalletPubkey) {
    return (
      <div className={cn("flex items-center gap-4", className)}>
        <div className="flex flex-col text-right">
          <span className="text-sm font-medium text-foreground">Connected</span>
          <span className="text-xs text-muted-foreground font-mono">
            {smartWalletPubkey.toBase58().slice(0, 4)}...{smartWalletPubkey.toBase58().slice(-4)}
          </span>
        </div>
        <button
          onClick={() => disconnect()}
          className="h-9 px-4 py-2 border border-destructive text-destructive hover:bg-destructive hover:text-white text-xs font-bold uppercase transition-colors"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => connect()}
      disabled={isConnecting}
      className={cn(
        "h-10 px-6 bg-primary text-primary-foreground font-bold uppercase tracking-wider text-xs flex items-center gap-2 hover:bg-primary/90 transition-all active:translate-y-0.5 border-b-2 border-r-2 border-primary-foreground/20",
        className
      )}
    >
      {isConnecting ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Fingerprint className="w-4 h-4" />
      )}
      {isConnecting ? "Verifying..." : "Sign in with Passkey"}
    </button>
  );
}
