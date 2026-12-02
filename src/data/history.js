// Seeded demo history, spread over the last 30 days relative to "now",
// so the period filters (24h / 7d / 30d) always have something to show.
import {rate} from "./market";

const HOUR = 60 * 60 * 1000;
const ago = (hours) => new Date(Date.now() - hours * HOUR).toISOString();

let nextId = 1;
export const newId = (prefix) => `${prefix}-${Date.now().toString(36)}-${nextId++}`;

// amount is in the base coin, price in the quote coin
const order = (hours, pair, side, type, status, amount, priceFactor = 1) => {
    const [base, quote] = pair.split('/');
    return {id: newId('o'), time: ago(hours), pair, side, type, status, amount, price: rate(base, quote) * priceFactor};
};

export const seedOrders = () => [
    order(2, 'ETH/USDT', 'Buy', 'market', 'filled', 0.25),
    order(5, 'BTC/USDT', 'Buy', 'limit', 'open', 0.01, 0.97),
    order(20, 'LTC/USDT', 'Sell', 'market', 'filled', 3),
    order(30, 'BNB/USDT', 'Buy', 'limit', 'cancelled', 0.5, 0.95),
    order(50, 'ETH/BTC', 'Sell', 'limit', 'filled', 0.4, 1.01),
    order(72, 'BTC/EUR', 'Buy', 'market', 'filled', 0.005),
    order(120, 'TRX/USDT', 'Buy', 'market', 'filled', 1500),
    order(160, 'USDT/EUR', 'Sell', 'limit', 'cancelled', 200, 1.02),
    order(260, 'ETH/EUR', 'Buy', 'market', 'filled', 0.1),
    order(400, 'LTC/BTC', 'Buy', 'limit', 'filled', 5, 0.98),
    order(600, 'BTC/USDT', 'Sell', 'market', 'filled', 0.004),
];

// kind: send | receive | exchange; amount is signed (what the wallet gained or lost)
export const seedTransactions = () => [
    {id: newId('t'), time: ago(1), kind: 'receive', coin: 'USDT', amount: 321.201, counterparty: 'R0v7k2pQ1TItZ'},
    {id: newId('t'), time: ago(9), kind: 'exchange', coin: 'BTC', amount: 0.0125, counterparty: 'ETH → BTC'},
    {id: newId('t'), time: ago(26), kind: 'send', coin: 'USDT', amount: -191.201, counterparty: '4WHx9cVaJRloe'},
    {id: newId('t'), time: ago(55), kind: 'receive', coin: 'ETH', amount: 0.5, counterparty: '0x7aE3f19B42c'},
    {id: newId('t'), time: ago(98), kind: 'send', coin: 'LTC', amount: -2.5, counterparty: 'LQ3kz8WnP9tX'},
    {id: newId('t'), time: ago(150), kind: 'exchange', coin: 'USDT', amount: 840, counterparty: 'ETH → USDT'},
    {id: newId('t'), time: ago(230), kind: 'receive', coin: 'BNB', amount: 1, counterparty: 'bnb1q8x4m2ruh'},
    {id: newId('t'), time: ago(410), kind: 'send', coin: 'TRX', amount: -250, counterparty: 'TXz8Lm4qWc2'},
    {id: newId('t'), time: ago(620), kind: 'receive', coin: 'BTC', amount: 0.03, counterparty: 'bc1qv7f5xk2u'},
];

// "24-12-02" and "14:05:09", the formats the History lists already use
export const formatDate = (iso) => {
    const d = new Date(iso);
    const pad = (n) => String(n).padStart(2, '0');
    return {
        date: `${String(d.getFullYear()).slice(2)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
        time: `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`,
    };
};

// Shortened address: "4WHx...JRloe"
export const shortAddress = (value) =>
    value.length > 10 && !value.includes('→') ? `${value.slice(0, 4)}...${value.slice(-5)}` : value;
