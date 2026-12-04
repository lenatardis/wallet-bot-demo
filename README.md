# Wallet Bot Demo

[![Deploy](https://github.com/lenatardis/wallet-bot-demo/actions/workflows/deploy.yml/badge.svg)](https://github.com/lenatardis/wallet-bot-demo/actions/workflows/deploy.yml)

Browser version of a **Telegram Mini App** for a crypto wallet bot, so it can be tried without Telegram.

**Live:** [lenatardis.github.io/wallet-bot-demo](https://lenatardis.github.io/wallet-bot-demo/) · Telegram version: [@avreactbot](https://t.me/avreactbot) ([source](https://github.com/lenatardis/tg-web-app-crypto-bot-react))

> **Demo only.** No backend is connected. All balances, transactions, addresses and IDs are fictional. Actions you take (orders, exchanges, withdrawals) change the demo data until you reload.

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/main.png" width="200" alt="Main"><br>Main</td>
    <td align="center"><img src="docs/screenshots/wallet.png" width="200" alt="Wallet"><br>Wallet</td>
    <td align="center"><img src="docs/screenshots/exchange.png" width="200" alt="Exchange"><br>Exchange</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/spot.png" width="200" alt="Spot trading"><br>Spot trading</td>
    <td align="center"><img src="docs/screenshots/pair-picker.png" width="200" alt="Pair picker"><br>Pair picker</td>
    <td align="center"><img src="docs/screenshots/history.png" width="200" alt="Order history"><br>Order history</td>
  </tr>
</table>

## What you can do

- **Wallet:** balances per coin with their value; search and filter; deposit addresses with QR codes; withdrawal with amount checks, fee and 2FA step.
- **Exchange:** swap between coins at a consistent rate, with balance checks.
- **Spot:** pick a trading pair (search, filters, favourites), buy or sell with a slider. Market orders fill at once and move balances; limit orders wait in *Open orders* and can be cancelled.
- **History:** orders and transactions, including the ones you just made, with filters by type, period, pair or coin.

## Stack

React 18 · Redux Toolkit · React Router 7 (lazy-loaded routes) · SCSS modules · MUI date fields · Vite · Vitest

All prices, rates and balance values come from one fictional market model (`src/data/market.js`); balances, orders and transactions live in the Redux store and change with your actions. See the [Telegram version's README](https://github.com/lenatardis/tg-web-app-crypto-bot-react#how-its-built) for details.

## Differences from the Telegram version

- Hash routing (`/#/wallet`), so deep links work on GitHub Pages.
- A small stand-in replaces `window.Telegram.WebApp` (user ID, `ready`/`expand`). The QR scanner only works inside Telegram; here it says so.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # dev server
npm test          # unit tests
npm run build     # production build into build/
npm run preview   # serve the production build locally
```

## Deploy

On every push to `main`, `.github/workflows/deploy.yml` runs the tests, builds the app and publishes it to GitHub Pages
(repo **Settings → Pages → Source: GitHub Actions**).
