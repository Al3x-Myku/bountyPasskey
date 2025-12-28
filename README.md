# Lazorkit Starter Kit 🚀

> **The definitive starter template for building Passkey-powered Solana apps with gasless transactions.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Solana](https://img.shields.io/badge/Solana-Devnet-purple)](https://solana.com/)
[![Lazorkit SDK](https://img.shields.io/badge/Lazorkit-v2.0.1-green)](https://docs.lazorkit.com/)

## 🎯 What is This?

A production-ready Next.js starter template demonstrating **Lazorkit SDK** integration for:

- **🔐 Passkey Authentication** — Sign in with Face ID / Touch ID / Windows Hello. No seed phrases!
- **⛽ Gasless Transactions** — Users don't need SOL. Paymaster sponsors all fees.
- **📱 Smart Wallets** — On-chain PDAs controlled by WebAuthn credentials.

Perfect for developers building the next generation of user-friendly Solana apps.

---

## ✨ Features

| Feature                  | Description                                |
| ------------------------ | ------------------------------------------ |
| **Passkey Login**        | Biometric authentication via WebAuthn      |
| **Gasless Transactions** | Paymaster-sponsored fees on Devnet         |
| **Smart Wallet PDAs**    | Secure on-chain accounts tied to passkeys  |
| **Session Persistence**  | Automatic reconnection on page reload      |
| **TypeScript**           | Full type safety throughout                |
| **Modern UI**            | Clean, responsive design with Tailwind CSS |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         User's Device                           │
│  ┌─────────────┐    ┌──────────────────┐    ┌───────────────┐  │
│  │  Browser    │───▶│  Lazorkit SDK    │───▶│ WebAuthn API  │  │
│  │  (React)    │    │  (Provider)      │    │ (Passkeys)    │  │
│  └─────────────┘    └──────────────────┘    └───────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Lazorkit Infrastructure                     │
│  ┌─────────────┐    ┌──────────────────┐    ┌───────────────┐  │
│  │  Portal     │    │  Paymaster       │    │ Smart Wallet  │  │
│  │  (Auth UI)  │    │  (Gas Sponsor)   │    │ (On-chain)    │  │
│  └─────────────┘    └──────────────────┘    └───────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌───────────────────┐
                    │   Solana Devnet   │
                    └───────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- A browser with WebAuthn support (Chrome, Safari, Edge)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/lazorkit-starter.git
cd lazorkit-starter

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Try It Out

1. **Click "Sign in with Passkey"** — Create a new passkey with your biometrics
2. **View your Smart Wallet address** — Displayed after successful connection
3. **Click "Send Gasless TX"** — Submit a real transaction to Solana Devnet
4. **Check the transaction** — Click the hash link to view on Solscan

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with LazorProvider
│   ├── page.tsx             # Main landing page
│   └── globals.css          # Global styles
├── components/
│   ├── lazorkit/
│   │   └── LazorkitProvider.tsx  # SDK configuration wrapper
│   ├── auth/
│   │   └── PasskeyLogin.tsx      # Login button component
│   ├── transaction/
│   │   └── GaslessClaim.tsx      # Gasless transaction demo
│   └── GlobalPolyfill.tsx        # Node.js polyfills for browser
└── lib/
    └── utils.ts             # Utility functions
```

---

## 🔧 Configuration

The Lazorkit SDK is configured in `src/components/lazorkit/LazorkitProvider.tsx`:

```tsx
const CONFIG = {
  RPC_URL: "https://api.devnet.solana.com",
  PORTAL_URL: "https://portal.lazor.sh",
  PAYMASTER: {
    paymasterUrl: "https://kora.devnet.lazorkit.com",
  },
};
```

| Config            | Description                                  |
| ----------------- | -------------------------------------------- |
| `rpcUrl`          | Solana RPC endpoint (use devnet for testing) |
| `portalUrl`       | Lazorkit authentication portal               |
| `paymasterConfig` | Paymaster service for gas sponsorship        |

---

## 📚 Tutorials

### [1. Setting Up Passkey Authentication](./docs/01-setup-passkey.md)

Learn how to integrate `LazorkitProvider` and create a passkey login flow.

### [2. Implementing Gasless Transactions](./docs/02-gasless-transactions.md)

Send sponsored transactions using `signAndSendTransaction`.

---

## 🔑 Key Concepts

### Passkey-Based Smart Wallets

Unlike traditional wallets with seed phrases, Lazorkit wallets are:

- **Tied to your device's biometrics** (Secure Enclave)
- **Non-custodial** — You control the keys
- **Recoverable** — Sync across devices via iCloud/Google

### Gasless (Sponsored) Transactions

The Paymaster service:

1. Receives your signed transaction intent
2. Wraps it with fee payment
3. Submits to Solana and pays all fees

Users never need to hold SOL for gas!

---

## 🐛 Troubleshooting

### "Signing failed" Error

This is a WebAuthn issue. Try:

- Use **Chrome or Safari** (Firefox has limited support)
- Ensure you're on `localhost:3000` (secure context required)
- Try **disconnecting and reconnecting** with a fresh passkey

### "Maximum update depth exceeded"

Make sure your `LazorkitProvider` has all three required props:

- `rpcUrl`
- `portalUrl`
- `paymasterConfig`

### Linux Users

WebAuthn on Linux requires:

- Official Google Chrome (not Chromium)
- A physical security key, OR
- Chrome sync with Google account passkeys

---

## 🔗 Resources

- [Lazorkit Documentation](https://docs.lazorkit.com/)
- [Lazorkit GitHub](https://github.com/lazor-kit)
- [Lazorkit Telegram](https://t.me/lazorkit)
- [Solana Developer Docs](https://docs.solana.com/)

---

## 📄 License

MIT License — See [LICENSE](./LICENSE) for details.

---

<div align="center">
  <strong>Built with ❤️ for the Lazorkit Solana Bounty 2025</strong>
  <br><br>
  <a href="https://superteam.fun">Superteam</a> •
  <a href="https://lazorkit.com">Lazorkit</a> •
  <a href="https://solana.com">Solana</a>
</div>
