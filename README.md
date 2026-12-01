# Wallet Bot Demo

Web version of a **Telegram Mini App** for a crypto wallet bot, so it can be viewed in a regular browser.

> **Demo only.** No backend is connected. All balances, transactions, addresses and IDs are fictional.

## Screens

Main · Wallet (deposit, withdraw, QR, deposit addresses) · Pro (spot, exchange) · Manager (crypto / fiat) · History (orders, transactions) · Account & 2FA verification flow

## Stack

React 18 · React Router 6 · Redux Toolkit · MUI date pickers · SCSS modules · Create React App

## Differences from the Telegram version

- Hash routing (`/#/wallet`), so deep links work on GitHub Pages
- A small stub replaces `window.Telegram.WebApp` (user ID, `ready`/`expand`). The Telegram-only QR scanner does nothing here.

## Run locally

```bash
npm install
npm start
```

## Deploy

On every push to `main`, `.github/workflows/deploy.yml` builds the app and publishes it to GitHub Pages
(repo **Settings → Pages → Source: GitHub Actions**).
