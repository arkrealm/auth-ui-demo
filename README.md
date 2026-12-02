# ArkRealm Auth UI Demo (`auth-ui-demo`)

An open-source **Next.js App Router** reference frontend by [**ArkRealm**](https://arkrealm.mukteswar.me), wired to [`auth-api-demo`](https://github.com/arkrealm/auth-api-demo) using stateful `HttpOnly` Redis session cookies.

* **Live Hosted Demo:** [auth.mukteswar.me](https://auth.mukteswar.me)
* **Storefront & Full Starter Kit:** [arkrealm.mukteswar.me/products/auth-starter](https://arkrealm.mukteswar.me/products/auth-starter)
* **Documentation:** [arkrealm.mukteswar.me/docs](https://arkrealm.mukteswar.me/docs)

## Features

* **Account Registration & Auto-Login (`/register`)** — Chains `POST /auth/register` and `POST /auth/login` with client-side validation and password visibility toggles.
* **Cookie-Backed Sign In (`/login`)** — Authenticates with `credentials: "include"` so the browser stores the `HttpOnly` `sessionId` cookie issued by Express, with normalized Zod validation and rate-limit error messages.
* **Live Redis Session Dashboard (`/dashboard`)** — Displays authenticated user details (`GET /auth/me`), active multi-device Redis sessions (`GET /auth/sessions`), single-device revocation (`DELETE /auth/sessions/:id`), other-device logout (`POST /auth/logout-all`), and current session sign-out (`POST /auth/logout`).
* **Zero Extra UI Dependencies** — Built with Next.js App Router, React, TypeScript, and Tailwind CSS v4.

## Prerequisites

1. **Node.js 22+** and **pnpm**
2. A running instance of [**`auth-api-demo`**](https://github.com/arkrealm/auth-api-demo) on `http://localhost:3000` with `CLIENT_URL=http://localhost:3001` configured for cross-port CORS credentials.

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/arkrealm/auth-ui-demo.git
cd auth-ui-demo

# 2. Install dependencies
pnpm install

# 3. Configure environment variables
cp .env.example .env.local

# 4. Start the development server on http://localhost:3001
pnpm dev
```

Open `http://localhost:3001` in your browser, create a demo account, and inspect active Redis sessions on `/dashboard`.

## Project Structure

```text
src/
├── app/
│   ├── dashboard/page.tsx   # Authenticated session & multi-device revocation UI
│   ├── login/page.tsx       # Credential login form
│   ├── register/page.tsx    # Account registration + auto-login flow
│   ├── globals.css          # ArkRealm Obsidian & Electric Indigo theme tokens
│   ├── layout.tsx           # Root shell & navbar
│   └── page.tsx             # Landing page & connected endpoint reference
├── components/
│   ├── navbar.tsx           # Persistent navigation & API Docs shortcut
│   └── ui.tsx               # Reusable Button, Input, PasswordInput, Card, and Alert primitives
└── lib/
    └── api.ts               # Typed credentialed fetch wrapper & error normalizer
```

## Full Production Starter Kit

Looking for the complete production backend and frontend starter with Argon2id hashing, TOTP two-factor authentication, Google OAuth 2.0 (PKCE + One Tap), email verification, password reset flows, and commercial licensing?

👉 [**Get ArkRealm Auth Starter**](https://arkrealm.mukteswar.me/products/auth-starter) · [**Read the Docs**](https://arkrealm.mukteswar.me/docs)

## License

Released under the [MIT License](./LICENSE) by [**ArkRealm**](https://arkrealm.mukteswar.me).
