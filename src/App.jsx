import {useEffect} from "react";
import {useTelegram} from "./hooks/useTelegram";
import Layout from "./components/Layout/Layout";
import Main from "./components/Main/Main";
import ErrorPage from "./components/Common/ErrorPage/ErrorPage";
import {
    createHashRouter,
    RouterProvider,
} from "react-router-dom";
import './App.scss';

// Every page except Main is loaded on demand, in its own chunk.
// The router waits for the chunk before switching, so the current page stays visible meanwhile.
const page = (load) => () => load().then((module) => ({Component: module.default}));

const router = createHashRouter([
    {
        path: "/",
        Component: Layout,
        ErrorBoundary: ErrorPage,
        children: [
            {index: true, Component: Main},
            {path: "history", lazy: page(() => import("./components/History/History"))},
            {path: "history/orders", lazy: page(() => import("./components/History/Orders/Orders"))},
            {path: "history/transactions", lazy: page(() => import("./components/History/Transactions/Transactions"))},
            {path: "account", lazy: page(() => import("./components/Account/Account"))},
            {path: "verification", lazy: page(() => import("./components/Verification/Verification"))},
            {path: "verification/step2", lazy: page(() => import("./components/Verification/Verification_step2"))},
            {path: "verification/step3", lazy: page(() => import("./components/Verification/Verification_step3"))},
            {path: "verification/switcher", lazy: page(() => import("./components/Verification/Switcher_page"))},
            {path: "verification/warning", lazy: page(() => import("./components/Verification/Warning"))},
            {path: "verification/confirmation", lazy: page(() => import("./components/Verification/Disabling_confirmation"))},
            {path: "csv", lazy: page(() => import("./components/CSV/CSV"))},
            {path: "pro", lazy: page(() => import("./components/Pro/Pro"))},
            {path: "pro/spot", lazy: page(() => import("./components/Pro/Spot/Spot"))},
            {path: "pro/exchange", lazy: page(() => import("./components/Pro/Exchange/Exchange"))},
            {path: "pro/exchange/warrant", lazy: page(() => import("./components/Pro/Exchange/Warrant/Warrant"))},
            {path: "manager", lazy: page(() => import("./components/Manager/Manager"))},
            {path: "manager/crypto", lazy: page(() => import("./components/Manager/Crypto/Crypto"))},
            {path: "manager/fiat", lazy: page(() => import("./components/Manager/Fiat/Fiat"))},
            {path: "wallet", lazy: page(() => import("./components/Wallet/AllCurrencies/Wallet"))},
            {path: "wallet/currency", lazy: page(() => import("./components/Wallet/SelectedCurrency/SelectedCurrency"))},
            {path: "wallet/managerdeposit", lazy: page(() => import("./components/Wallet/ManagerDepositAddresses/ManagerDepositAddresses"))},
            {path: "wallet/withdraw", lazy: page(() => import("./components/Wallet/Withdraw/Withdraw"))},
            {path: "wallet/withdraw/currency", lazy: page(() => import("./components/Wallet/Withdraw/Currency"))},
            {path: "wallet/withdraw/authenticator", lazy: page(() => import("./components/Wallet/Withdraw/Authenticator"))},
            {path: "wallet/withdraw/status", lazy: page(() => import("./components/Wallet/Withdraw/Status"))},
            {path: "wallet/deposit", lazy: page(() => import("./components/Wallet/Deposit/Deposit"))},
            {path: "wallet/deposit/qr", lazy: page(() => import("./components/Wallet/Deposit/Qr"))},
        ],
    },
]);

function App() {
    const {tg} = useTelegram();

    useEffect(() => {
        tg.ready();

        if (tg.expand) {
            tg.expand();
        }
    }, [tg]);

    return (
        <div className="resize main-content">
            <RouterProvider router={router} future={{v7_startTransition: true}}/>
        </div>
    );
}

export default App;
