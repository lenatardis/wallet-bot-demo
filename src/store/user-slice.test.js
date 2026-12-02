import {describe, expect, it} from 'vitest';
import reducer, {placeOrder, cancelOrder, executeExchange, withdraw} from './user-slice';
import {rate} from '../data/market';

const initial = () => reducer(undefined, {type: '@@init'});
const balance = (state, coin) => state.currencyInfo.find(c => c.name === coin).balance;

describe('seeded history', () => {
    it('has varied orders and transactions', () => {
        const state = initial();
        expect(new Set(state.orders.map(o => o.status))).toEqual(new Set(['filled', 'open', 'cancelled']));
        expect(new Set(state.transactions.map(t => t.kind))).toEqual(new Set(['send', 'receive', 'exchange']));
    });
});

describe('placeOrder', () => {
    it('market buy fills and moves balances', () => {
        const price = rate('ETH', 'USDT');
        const state = reducer(initial(), placeOrder({pair: 'ETH/USDT', side: 'Buy', type: 'market', amount: 0.5, price}));
        expect(state.orders[0]).toMatchObject({pair: 'ETH/USDT', side: 'Buy', status: 'filled', amount: 0.5});
        expect(balance(state, 'ETH')).toBeCloseTo(3.5, 10);
        expect(balance(state, 'USDT')).toBeCloseTo(2655.0498 - 0.5 * price, 6);
    });

    it('market sell moves balances the other way', () => {
        const price = rate('BTC', 'USDT');
        const state = reducer(initial(), placeOrder({pair: 'BTC/USDT', side: 'Sell', type: 'market', amount: 0.0125, price}));
        expect(balance(state, 'BTC')).toBeCloseTo(0.03, 10);
        expect(balance(state, 'USDT')).toBeCloseTo(2655.0498 + 800, 6);
    });

    it('limit order stays open and does not touch balances', () => {
        const before = initial();
        const state = reducer(before, placeOrder({pair: 'ETH/USDT', side: 'Buy', type: 'limit', amount: 0.1, price: 3000}));
        expect(state.orders[0].status).toBe('open');
        expect(state.currencyInfo).toEqual(before.currencyInfo);
    });

    it('cancelOrder cancels open orders only', () => {
        let state = reducer(initial(), placeOrder({pair: 'ETH/USDT', side: 'Buy', type: 'limit', amount: 0.1, price: 3000}));
        const id = state.orders[0].id;
        state = reducer(state, cancelOrder(id));
        expect(state.orders[0].status).toBe('cancelled');

        const filled = state.orders.find(o => o.status === 'filled');
        state = reducer(state, cancelOrder(filled.id));
        expect(state.orders.find(o => o.id === filled.id).status).toBe('filled');
    });
});

describe('executeExchange', () => {
    it('moves balances and records an exchange transaction', () => {
        const getAmount = rate('ETH', 'BTC');
        const state = reducer(initial(), executeExchange({give: 'ETH', get: 'BTC', giveAmount: 1, getAmount}));
        expect(balance(state, 'ETH')).toBeCloseTo(2, 10);
        expect(balance(state, 'BTC')).toBeCloseTo(0.0425 + getAmount, 10);
        expect(state.transactions[0]).toMatchObject({kind: 'exchange', coin: 'BTC', counterparty: 'ETH → BTC'});
    });
});

describe('withdraw', () => {
    it('lowers the balance and records a send', () => {
        const state = reducer(initial(), withdraw({coin: 'USDT', amount: 100, address: 'TXz8Lm4qWc2pq9Rt'}));
        expect(balance(state, 'USDT')).toBeCloseTo(2555.0498, 6);
        expect(state.transactions[0]).toMatchObject({kind: 'send', coin: 'USDT', amount: -100});
    });

    it('never takes a balance below zero', () => {
        const state = reducer(initial(), withdraw({coin: 'BNB', amount: 50, address: 'x'}));
        expect(balance(state, 'BNB')).toBe(0);
    });
});
