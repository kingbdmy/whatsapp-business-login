# WhatsApp Business Login (Desktop Starter)

A Tauri + React + TypeScript desktop starter for onboarding a **WhatsApp Business Platform** account through Meta. The interface lets the operator choose between **Meta Embedded Signup** (recommended for onboarding businesses) and a standard Meta OAuth flow.

> This starter is UI-only. It does not authenticate, request tokens, or save account sessions yet. It intentionally does not capture WhatsApp Web sessions or credentials.

## Requirements

- Node.js (current LTS) and npm
- Rust toolchain and the platform prerequisites for [Tauri 2](https://v2.tauri.app/start/prerequisites/)

## Run the desktop app

```sh
npm install
npm run tauri dev
```

Build a distributable with:

```sh
npm run tauri build
```

## Next implementation steps

1. Create/configure a Meta app and enable the required WhatsApp Business Platform products and permissions. Configure the exact redirect/callback URLs in Meta.
2. Implement Embedded Signup using Meta's current official SDK and flow for your app type. Keep the Meta app secret out of the desktop bundle.
3. Exchange authorization codes and validate callback state on a trusted backend. Do not treat a desktop-embedded client secret as secret.
4. Store only the minimum required credentials using an OS-backed secure store (or keep tokens server-side); support revocation, expiry/refresh, and account disconnect.
5. Add account details only after the backend validates the completed onboarding and returns safe display data.

The standard OAuth option is shown as a selectable scaffold path, not an implemented sign-in flow. Configure and review the exact scopes and redirect handling against Meta's current documentation before enabling either flow.

## Security boundaries

- Never ask for a WhatsApp Web QR code, browser profile, or session cookie.
- Never commit Meta app secrets or access tokens.
- Use HTTPS for the backend and OAuth redirect exchange; validate `state` and enforce redirect URI allowlists.
- Keep tokens out of logs, crash reports, UI state, and source control. Add a clear disconnect/revocation path.

## Stack

- Tauri 2
- React + TypeScript + Vite
- Rust shell with no privileged commands enabled in this scaffold
