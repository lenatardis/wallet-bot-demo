import styles from "./Main.module.scss";
import {useSelector} from "react-redux";
import Header from "./Header";
import {getUser, getCurrencyInfo} from "../../store/selectors";
import TotalBlock from "./TotalBlock";
import CurrencyList from "./CurrencyList";
import {COINS, walletAssets, walletTotalEur, formatPrice, format} from "../../data/market";

import MainLinks from "./MainLinks";

const Main = () => {
    const {currency, sign} = useSelector(getUser)[0];
    const currencyInfo = useSelector(getCurrencyInfo);
    const total = walletTotalEur(currencyInfo);

    // Each coin: market price in USDT, and the value of the wallet's holding in USD
    const cryptoCurrencies = walletAssets(currencyInfo).map(({code, src, usd}) => ({
        icon: src,
        name: code,
        value: formatPrice(COINS[code].usd / COINS.USDT.usd),
        value2: `${format(usd, 2)}$`,
        change: COINS[code].change24h,
    }));

    return (
        <div className={styles.main}>
            <Header back text="Main" qr/>
            <TotalBlock currency={currency} total={total} sign={sign}/>
            <MainLinks/>
            <CurrencyList cryptoCurrencies={cryptoCurrencies}/>
        </div>
    )
}
export default Main;