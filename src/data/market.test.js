import {describe, expect, it} from 'vitest';
import {
    COINS, PAIRS, rate, toNumber, balanceOf, formatPrice, formatAmount, formatIn, plainPrice,
    walletAssets, balanceRows, walletTotalEur,
} from './market';

const wallet = [
    {name: 'USDT', balance: '2,655.0498'},
    {name: 'BTC', balance: 0.0425},
    {name: 'ETH', balance: 3},
    {name: 'XYZ', balance: 5}, // unknown coin: ignored
];

describe('rates', () => {
    it('keeps the rates shown elsewhere in the demo', () => {
        expect(rate('USDT', 'EUR')).toBeCloseTo(0.9154, 8);
        expect(rate('ETH', 'BTC')).toBeCloseTo(0.05246116, 8);
    });

    it('is consistent both ways and with a coin itself', () => {
        expect(rate('BTC', 'ETH') * rate('ETH', 'BTC')).toBeCloseTo(1, 10);
        expect(rate('LTC', 'LTC')).toBe(1);
    });

    it('only lists pairs of known coins, quoted in crypto or fiat', () => {
        for (const [base, quote] of PAIRS) {
            expect(COINS[base]).toBeDefined();
            expect(COINS[quote]).toBeDefined();
            expect(base).not.toBe(quote);
        }
    });
});

describe('numbers', () => {
    it('parses balances written with thousands separators', () => {
        expect(toNumber('2,655.0498')).toBe(2655.0498);
        expect(toNumber(3)).toBe(3);
        expect(toNumber(undefined)).toBe(0);
        expect(toNumber('abc')).toBe(0);
    });

    it('reads balances from the wallet, 0 for missing coins', () => {
        expect(balanceOf(wallet, 'USDT')).toBe(2655.0498);
        expect(balanceOf(wallet, 'LTC')).toBe(0);
    });

    it('formats prices by size', () => {
        expect(formatPrice(64000)).toBe('64,000.00');
        expect(formatPrice(80)).toBe('80.00');
        expect(formatPrice(0.9154)).toBe('0.9154');
        expect(formatPrice(0.00125)).toBe('0.00125');
    });

    it('formats amounts and totals', () => {
        expect(formatAmount(2655.0498)).toBe('2,655.0498');
        expect(formatAmount(0.0425)).toBe('0.0425');
        expect(formatAmount(0.10492232)).toBe('0.104922');
        expect(formatIn('USDT', 2430.4321)).toBe('2,430.43');
        expect(formatIn('EUR', 12)).toBe('12.00');
        expect(formatIn('BTC', 0.5)).toBe('0.5000');
    });

    it('gives a plain number for inputs', () => {
        expect(plainPrice(58585.6)).toBe('58585.6');
        expect(plainPrice(0.91540000)).toBe('0.9154');
    });
});

describe('wallet', () => {
    it('values known coins in USD', () => {
        const assets = walletAssets(wallet);
        expect(assets.map(a => a.code)).toEqual(['USDT', 'BTC', 'ETH']);
        expect(assets.find(a => a.code === 'BTC').usd).toBeCloseTo(2720, 6);
    });

    it('builds list rows with USD values', () => {
        const [usdt, btc] = balanceRows(wallet);
        expect(usdt).toMatchObject({name: 'Tether USD', abbr: 'USDT', value: '2,655.0498 USDT', value2: '2,655.05 USD'});
        expect(btc).toMatchObject({name: 'BTC', value: '0.0425 BTC', value2: '2,720.00 USD'});
    });

    it('totals the wallet in EUR, written the European way', () => {
        const usd = 2655.0498 + 0.0425 * 64000 + 3 * COINS.ETH.usd;
        const expected = (usd * 0.9154).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        expect(walletTotalEur(wallet)).toBe(expected);
    });
});
