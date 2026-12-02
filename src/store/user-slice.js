import {createSlice} from "@reduxjs/toolkit";
import IconTether from "../assets/images/tether.svg";
import IconBitcoin from "../assets/images/bitcoin.svg";
import IconLitecoin from "../assets/images/litecoin.svg";
import IconEtherium from "../assets/images/etherium.svg";
import IconSomecoin from "../assets/images/somecoin.svg";
import IconTRX from "../assets/images/trx.svg";
import {seedOrders, seedTransactions, newId} from "../data/history";

const initialState = {
    user: [
        {currency: "eur", total: "27 378,00", sign: '€'}
    ],

    exchange:
        {give: 'ETH', get: 'BTC', giveAmount: 0, getAmount: 0},

    selectedCurrency: 'USDT',

    currencyInfo: [
        {name: "USDT", commercial: 0, warrants: 0, balance: 2655.0498, src: IconTether, networks: ['TRC20', 'ERC20']},
        {name: "BTC", commercial: 0, warrants: 0, balance: 0.0425, src: IconBitcoin, networks: ['BTC']},
        {name: "LTC", commercial: 0, warrants: 0, balance: 12.5, src: IconLitecoin, networks: ['LTC']},
        {name: "ETH", commercial: 0, warrants: 0, balance: 3, src: IconEtherium, networks: ['ERC20']},
        {name: "BNB", commercial: 0, warrants: 0, balance: 1, src: IconSomecoin, networks: ['BSC']},
        {name: "TRX", commercial: 0, warrants: 0, balance: 1, src: IconTRX, networks: ['TRC20']},
    ],

    networks: {
        "TRC20": [
            {"name": "Wallet-1", "address": "AdXn0uQbzNdss"},
            {"name": "Wallet-2", "address": "RdTHDQbzNdsds"},
            {"name": "Wallet-3", "address": "RdTCVNQbzNdsds"}
        ],
        "ERC20": [
            {"name": "Wallet-1", "address": "AdXn0dsdsdsdsds"},
            {"name": "Wallet-2", "address": "JsffLddsdfdsddw"},
            {"name": "Wallet-3", "address": "RdaHdjjdJkwdw"}
        ],
        "BTC": [
            {"name": "Wallet-1", "address": "AdXn0dsfdsfswdw"},
            {"name": "Wallet-2", "address": "Jsffsfsfdsdwdwe"},
            {"name": "Wallet-3", "address": "Rdafafsfsddwdw"}
        ],
        "LTC": [
            {"name": "Wallet-1", "address": "GdsfsEfsfsdwdw"},
            {"name": "Wallet-2", "address": "JGJhdhdhhdwdw"},
            {"name": "Wallet-3", "address": "KjdshdHkdkddqdq"}
        ],
        "BSC": [
            {"name": "Wallet-1", "address": "HdkdjJdkkdkdqdqw"},
            {"name": "Wallet-2", "address": "JLdjdjdHkkdkdqd"},
            {"name": "Wallet-3", "address": "LslssKkdkdkddqdq"}
        ]
    },

    selectedNetwork: '',

    currencyToWithdraw: 'USDT',

    currencyToWithdrawNetwork: '',

    amountToWithdraw:'',

    addressToWithdraw: '',

    currencyToDeposit: 'USDT',

    currencyToDepositNetwork: '',

    walletToDepositInfo: {name:'', address:''},

    googleAuth: false,

    // Demo history: seeded, then extended by Spot orders, exchanges and withdrawals
    orders: seedOrders(),
    transactions: seedTransactions(),
}

// Change a coin's balance in currencyInfo (never below 0)
const addBalance = (state, coin, delta) => {
    const item = state.currencyInfo.find(c => c.name === coin);
    if (item) {
        item.balance = Math.max(0, Number(item.balance) + delta);
    }
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setGiveCurrency(state, action) {
            state.exchange.give = action.payload;
        },

        setExchangeAmounts(state, action) {
            state.exchange.giveAmount = action.payload.giveAmount;
            state.exchange.getAmount = action.payload.getAmount;
        },

        setGetCurrency(state, action) {
            state.exchange.get = action.payload;
        },

        setSelectedCurrency(state, action) {
            state.selectedCurrency = action.payload;
        },

        setNetwork(state, action) {
            state.selectedNetwork = action.payload;
        },

        updateName(state, action) {
            let {address, addressName} = action.payload;

            Object.keys(state.networks).forEach(network => {
                const updatedWallets = state.networks[network].map(wallet => {
                    if (wallet.address === address) {
                        return {...wallet, name: addressName};
                    }
                    return wallet;
                });

                state.networks[network] = updatedWallets;

            });
        },

        createWallet(state, action) {
            let {address, network, name} = action.payload;

            // just for demo purposes
            function generateRandomAddress(baseAddress) {
                const randomString = Math.random().toString(36).substring(2, 8);
                return `${baseAddress}-${randomString}`;
            }

            const randomAddress = generateRandomAddress(address);
            let newWallet = {name: name, address: randomAddress};
            state.networks[network] = [...state.networks[network], newWallet];
        },

        deleteWallet(state, action) {
            let {address, network} = action.payload;
            state.networks[network] = state.networks[network].filter((wallet) => {
                return wallet.address !== address
            });
        },

        setCurrencyToWithdraw(state, action) {
            state.currencyToWithdraw = action.payload;
        },

        setCurrencyToWithdrawNetwork(state, action) {
            state.currencyToWithdrawNetwork = action.payload;
        },

        setAmountToWithdraw(state, action) {
            state.amountToWithdraw = action.payload;
        },

        setAddressToWithdraw(state, action) {
            state.addressToWithdraw = action.payload;
        },

        setCurrencyToDeposit(state, action) {
            state.currencyToDeposit = action.payload;
        },

        setCurrencyToDepositNetwork(state, action) {
            state.currencyToDepositNetwork = action.payload;
        },

        setWalletToDepositInfo(state, action) {
            let {name, address} = action.payload;
            state.walletToDepositInfo = {name, address};
        },

        setGoogleAuth(state, action) {
            state.googleAuth = action.payload;
        },

        // Spot order: market orders fill at once and move balances; limit orders stay open
        placeOrder(state, action) {
            const {pair, side, type, amount, price} = action.payload;
            const [base, quote] = pair.split('/');
            const filled = type === 'market';
            if (filled) {
                const total = amount * price;
                addBalance(state, base, side === 'Buy' ? amount : -amount);
                addBalance(state, quote, side === 'Buy' ? -total : total);
            }
            state.orders.unshift({
                id: newId('o'), time: new Date().toISOString(), pair, side, type,
                status: filled ? 'filled' : 'open', amount, price,
            });
        },

        cancelOrder(state, action) {
            const order = state.orders.find(o => o.id === action.payload);
            if (order && order.status === 'open') {
                order.status = 'cancelled';
            }
        },

        // Exchange page: move balances and record it in Transactions
        executeExchange(state, action) {
            const {give, get, giveAmount, getAmount} = action.payload;
            addBalance(state, give, -giveAmount);
            addBalance(state, get, getAmount);
            state.transactions.unshift({
                id: newId('t'), time: new Date().toISOString(), kind: 'exchange',
                coin: get, amount: getAmount, counterparty: `${give} → ${get}`,
            });
        },

        // Withdrawal confirmed with the 2FA code
        withdraw(state, action) {
            const {coin, amount, address} = action.payload;
            addBalance(state, coin, -amount);
            state.transactions.unshift({
                id: newId('t'), time: new Date().toISOString(), kind: 'send',
                coin, amount: -amount, counterparty: address,
            });
        }
    }
});
export default userSlice.reducer;

export const {
    setGiveCurrency,
    setGetCurrency,
    setExchangeAmounts,
    setSelectedCurrency,
    setNetwork,
    updateName,
    createWallet,
    setCurrencyToWithdraw,
    setCurrencyToWithdrawNetwork,
    setAmountToWithdraw,
    setAddressToWithdraw,
    setCurrencyToDeposit,
    setCurrencyToDepositNetwork,
    setWalletToDepositInfo,
    setGoogleAuth,
    deleteWallet,
    placeOrder,
    cancelOrder,
    executeExchange,
    withdraw
} = userSlice.actions;