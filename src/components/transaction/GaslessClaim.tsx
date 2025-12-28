"use client";

import { useState } from "react";
import { useWallet } from "@lazorkit/wallet";
import { Loader2, CheckCircle2, ArrowRight, ExternalLink } from "lucide-react";
import { SystemProgram } from "@solana/web3.js";
import { cn } from "@/lib/utils";

type Step = "idle" | "signing" | "relaying" | "confirmed" | "error";

export function GaslessClaim() {
  const { isConnected, smartWalletPubkey, signAndSendTransaction } = useWallet();
  const [status, setStatus] = useState<Step>("idle");
  const [txHash, setTxHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleClaim = async () => {
    if (!isConnected || !smartWalletPubkey) return;

    try {
      setStatus("signing");
      setError(null);
      
      // Create a self-transfer instruction (0 lamports)
      // This is the pattern from official Lazorkit docs
      const transferInstruction = SystemProgram.transfer({
        fromPubkey: smartWalletPubkey,
        toPubkey: smartWalletPubkey, // Self-transfer
        lamports: 0, // Zero SOL - just to create a real on-chain tx
      });

      setStatus("relaying");
      
      // Sign and send the transaction using Lazorkit's paymaster (gasless!)
      const signature = await signAndSendTransaction({
        instructions: [transferInstruction],
      });

      setStatus("confirmed");
      setTxHash(signature);
      console.log("Transaction confirmed:", signature);
      
    } catch (e) {
      console.error("Transaction failed:", e);
      setError(e instanceof Error ? e.message : "Transaction failed");
      setStatus("error");
    }
  };

  const resetState = () => {
    setStatus("idle");
    setTxHash(null);
    setError(null);
  };

  if (!isConnected) return null;

  return (
    <div className="w-full p-6 bg-card backdrop-blur-sm">
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-foreground uppercase tracking-tight">
            Gasless Transaction
          </h3>
          <p className="text-xs font-mono text-muted-foreground mt-2 border-l-2 border-primary pl-3">
            &gt; TX_TYPE: MEMO_INSTRUCTION <br/>
            &gt; NETWORK: SOLANA_DEVNET <br/>
            &gt; GAS_STRATEGY: PAYMASTER_SPONSORED
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <StepIndicator step="signing" current={status} label="Sign" />
            <div className="h-[2px] flex-1 mx-2 bg-muted relative overflow-hidden">
               {status !== "idle" && status !== "error" && (
                 <div className={cn(
                   "absolute inset-0 bg-primary origin-left transition-transform duration-1000",
                   status === "signing" ? "scale-x-50 animate-pulse" : "scale-x-100"
                 )} />
               )}
            </div>
            <StepIndicator step="relaying" current={status} label="Relay" />
            <div className="h-[2px] flex-1 mx-2 bg-muted relative overflow-hidden">
               {status === "relaying" || status === "confirmed" ? (
                 <div className={cn(
                   "absolute inset-0 bg-primary origin-left transition-transform duration-1000",
                   status === "relaying" ? "scale-x-50 animate-pulse" : "scale-x-100"
                 )} />
               ) : null}
            </div>
            <StepIndicator step="confirmed" current={status} label="Done" />
          </div>
        </div>

        {error && (
          <div className="p-3 bg-destructive/10 border border-destructive text-destructive text-xs font-mono">
            Error: {error}
          </div>
        )}

        <button
          onClick={status === "error" || status === "confirmed" ? resetState : handleClaim}
          disabled={status === "signing" || status === "relaying"}
          className={cn(
            "w-full h-12 font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 border-2",
            status === "idle" 
              ? "bg-primary border-primary text-primary-foreground hover:bg-primary/90" 
              : status === "error"
              ? "bg-destructive border-destructive text-white hover:bg-destructive/90"
              : status === "confirmed"
              ? "bg-green-600 border-green-600 text-white hover:bg-green-700"
              : "bg-muted border-border text-muted-foreground cursor-not-allowed"
          )}
        >
          {status === "idle" && (
            <>
              Send Gasless TX <ArrowRight className="w-4 h-4" />
            </>
          )}
          {status === "signing" && (
            <>
              <FingerprintLoader /> Waiting for Passkey...
            </>
          )}
          {status === "relaying" && (
             <>
               <Loader2 className="w-4 h-4 animate-spin" /> Submitting to Solana...
             </>
          )}
          {status === "confirmed" && (
            <>
              <CheckCircle2 className="w-4 h-4" /> Success! Try Again
            </>
          )}
          {status === "error" && (
            <>
              Try Again
            </>
          )}
        </button>

        {txHash && (
          <div className="text-center space-y-2 animate-in fade-in slide-in-from-bottom-2">
            <p className="text-xs text-muted-foreground">Transaction confirmed on Solana Devnet:</p>
            <a 
              href={`https://solscan.io/tx/${txHash}?cluster=devnet`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-mono text-primary hover:underline"
            >
              {txHash.slice(0, 8)}...{txHash.slice(-8)} <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

function StepIndicator({ step, current, label }: { step: Step; current: Step; label: string }) {
  const isCompleted = 
    (step === "signing" && (current === "relaying" || current === "confirmed")) ||
    (step === "relaying" && current === "confirmed") ||
    step === current;
    
  const isActive = step === current;
  const isError = current === "error";

  return (
    <div className={cn(
      "flex flex-col items-center gap-1 transition-colors", 
      isError ? "text-muted-foreground/50" :
      isActive || isCompleted ? "text-foreground" : "text-muted-foreground/50"
    )}>
      <div className={cn(
        "w-8 h-8 rounded-full flex items-center justify-center border-2 text-xs font-bold transition-all",
        isError ? "border-muted-foreground/30" :
        isActive ? "border-primary text-primary bg-primary/10 scale-110" : 
        isCompleted ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30"
      )}>
        {isCompleted && step !== current ? <CheckCircle2 className="w-4 h-4" /> : step === "signing" ? "1" : step === "relaying" ? "2" : "3"}
      </div>
      <span className="text-[10px] uppercase tracking-wider font-semibold">{label}</span>
    </div>
  );
}

function FingerprintLoader() {
  return (
    <div className="relative w-4 h-4">
      <span className="absolute inset-0 animate-ping inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
      <span className="relative inline-flex rounded-full h-4 w-4 bg-primary"></span>
    </div>
  );
}

