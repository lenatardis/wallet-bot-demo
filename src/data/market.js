// Fictional demo market: one USD price per coin, so every rate is consistent
// (USDT/EUR = 0.9154 and ETH/BTC = 0.05246116, as shown elsewhere in the demo).
import IconBitcoin from "../assets/images/bitcoin.svg";
import IconEthereum from "../assets/images/etherium.svg";
import IconTether from "../assets/images/tether.svg";
import IconLitecoin from "../assets/images/litecoin.svg";
import IconBnb from "../assets/images/somecoin.svg";
import IconTrx from "../assets/images/trx.svg";

export const COINS = {
    // change24h: fictional 24-hour price change, %
    BTC: {name: 'Bitcoin', src: IconBitcoin, usd: 64000, change24h: 2.14},
    ETH: {name: 'Ethereum', src: IconEthereum, usd: 3357.51424, change24h: 0.73},
    USDT: {name: 'Tether', src: IconTether, usd: 1, change24h: 0.01},
    LTC: {name: 'Litecoin', src: IconLitecoin, usd: 80, change24h: -1.32},
    BNB: {name: 'BNB', src: IconBnb, usd: 560, change24h: 0.45},
    TRX: {name: 'TRON', src: IconTrx, usd: 0.12, change24h: -0.58},
    EUR: {name: 'Euro', usd: 1 / 0.9154, fiat: true},
};

// Spot trading pairs: [base, quote]
export const PAIRS = [
    ['BTC', 'USDT'], ['ETH', 'USDT'], ['LTC', 'USDT'], ['BNB', 'USDT'], ['TRX', 'USDT'],
    ['ETH', 'BTC'], ['LTC', 'BTC'], ['BNB', 'BTC'],
    ['BTC', 'EUR'], ['ETH', 'EUR'], ['USDT', 'EUR'],
];

// How many `to` one `from` is worth
export const rate = (from, to) => COINS[from].usd / COINS[to].usd;

// Parse balances like '2,655.0498' or 3
export const toNumber = (value) => parseFloat(String(value ?? 0).replace(/,/g, '')) || 0;

// Balance of a coin from the wallet (store's currencyInfo); missing coins have 0
export const balanceOf = (currencyInfo, code) =>
    toNumber(currencyInfo.find(c => c.name === code)?.balance);

export const format = (value, digits) =>
    value.toLocaleString('en-US', {minimumFractionDigits: digits, maximumFractionDigits: digits});

// Prices and rates: fewer decimals for big numbers, more for small ones
export const priceDigits = (value) => (value >= 100 ? 2 : value >= 1 ? 4 : 8);
export const formatPrice = (value) => value.toLocaleString('en-US', {
    minimumFractionDigits: value >= 1 ? 2 : 4,
    maximumFractionDigits: priceDigits(value),
});

// Plain number for inputs (no thousands separators, no trailing zeros)
export const plainPrice = (value) => String(parseFloat(value.toFixed(priceDigits(value))));

// Coin amounts: 4 decimals, up to 6 for small amounts
export const formatAmount = (value) => value.toLocaleString('en-US', {
    minimumFractionDigits: 4,
    maximumFractionDigits: value !== 0 && value < 1 ? 6 : 4,
});

// Totals: 2 decimals for fiat and stablecoins, coin precision otherwise
export const formatIn = (code, value) =>
    (COINS[code].fiat || code === 'USDT' ? format(value, 2) : formatAmount(value));

// Wallet coins with their USD value, from the store's currencyInfo
export const walletAssets = (currencyInfo) => currencyInfo
    .filter(c => COINS[c.name])
    .map(c => {
        const balance = toNumber(c.balance);
        return {code: c.name, name: COINS[c.name].name, src: COINS[c.name].src, balance, usd: balance * COINS[c.name].usd};
    });

// Rows for balance lists (Deposit, Withdraw, Manager): "2,655.0498 USDT" / "2,655.05 USD"
export const balanceRows = (currencyInfo) => walletAssets(currencyInfo).map(({code, src, balance, usd}) => ({
    src,
    name: code === 'USDT' ? 'Tether USD' : code,
    abbr: code === 'USDT' ? 'USDT' : undefined,
    value: `${formatAmount(balance)} ${code}`,
    value2: `${format(usd, 2)} USD`,
}));

// Total of all wallets in EUR, written the European way: "15 568,93"
export const walletTotalEur = (currencyInfo) => {
    const usd = walletAssets(currencyInfo).reduce((sum, a) => sum + a.usd, 0);
    return format(usd / COINS.EUR.usd, 2).replace(/,/g, ' ').replace('.', ',');
};
