import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";
import { GlobalPolyfill } from "@/components/GlobalPolyfill";

const LazorProvider = dynamic(
  () => import("@/components/lazorkit/LazorkitProvider").then((mod) => mod.LazorProvider),
  { ssr: false }
);

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lazorkit Starter",
  description: "Solana Passkey Wallet Starter Kit",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn("antialiased font-sans", inter.className)}>
        <GlobalPolyfill />
        <LazorProvider>
          {children}
        </LazorProvider>
      </body>
    </html>
  );
}
