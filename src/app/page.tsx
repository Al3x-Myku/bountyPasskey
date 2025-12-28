import { PasskeyLogin } from "@/components/auth/PasskeyLogin";
import { GaslessClaim } from "@/components/transaction/GaslessClaim";

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative selection:bg-primary selection:text-primary-foreground">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav className="flex justify-between items-center mb-24 border-b border-border pb-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-primary" /> {/* Minimalist Square Logo */}
            <span className="text-xl font-bold tracking-tighter uppercase">Lazorkit <span className="text-muted-foreground font-normal">SDK</span></span>
          </div>
          <PasskeyLogin />
        </nav>

        <main className="grid md:grid-cols-12 gap-16 items-start">
          <div className="md:col-span-7 space-y-8">
            <div className="inline-block border border-primary text-primary px-3 py-1 text-xs font-bold uppercase tracking-widest bg-primary/5">
              Solana Bounty 2025
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">
              REMOVE <br /> THE <span className="text-primary">WALLET.</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-lg font-light leading-relaxed">
              Integrate biometric passkeys and gasless relays in minutes. <br/> The infrastructure for the next billion users.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8">
               <FeatureBox title="Zero Extension" desc="No Chrome extensions required." />
               <FeatureBox title="FaceID / TouchID" desc="Hardware-grade security." />
               <FeatureBox title="Gasless" desc="Paymaster sponsored fees." />
               <FeatureBox title="Devnet Ready" desc="Instant testing environment." />
            </div>
          </div>

          <div className="md:col-span-5 relative">
             {/* Stark Border Container */}
             <div className="border-2 border-primary bg-card relative shadow-[8px_8px_0px_0px_rgba(var(--primary))]">
                <div className="absolute -top-3 -left-1 bg-background px-2 text-xs font-mono text-primary font-bold">
                  DEMO_COMPONENT.tsx
                </div>
                <GaslessClaim />
             </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function FeatureBox({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="border border-border p-4 hover:border-primary transition-colors cursor-default group">
      <h3 className="font-bold text-sm uppercase mb-1 group-hover:text-primary">{title}</h3>
      <p className="text-xs text-muted-foreground">{desc}</p>
    </div>
  );
}
