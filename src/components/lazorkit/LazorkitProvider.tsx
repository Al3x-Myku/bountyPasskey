"use client";

import { LazorkitProvider } from "@lazorkit/wallet";
import { ReactNode, memo, useEffect, useState } from "react";

interface LazorProviderProps {
  children: ReactNode;
}

// Official LazorKit Devnet configuration from docs.lazorkit.com
const CONFIG = {
  RPC_URL: "https://api.devnet.solana.com",
  PORTAL_URL: "https://portal.lazor.sh",
  PAYMASTER: {
    paymasterUrl: "https://kora.devnet.lazorkit.com"
  }
};

// Inner component that only renders once the SDK is ready
const StableLazorkitProvider = memo(function StableLazorkitProvider({ 
  children 
}: { 
  children: ReactNode 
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

export function LazorProvider({ children }: LazorProviderProps) {
  const [isReady, setIsReady] = useState(false);
  
  useEffect(() => {
    // Delay SDK initialization to next tick to avoid hydration conflicts
    const timer = setTimeout(() => setIsReady(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!isReady) {
    return <>{children}</>;
  }

  return <StableLazorkitProvider>{children}</StableLazorkitProvider>;
}




