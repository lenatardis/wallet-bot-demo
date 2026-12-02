import styles from "./Exchange.module.scss";
import Header from "../../Common/Header/Header";
import useSubRoute from "../../../hooks/useSubRoute";
import NavLinks from "../../Common/NavLinks/NavLinks";
import React, {useState, useRef} from "react";
import IconUp from "../../../assets/images/up.svg";
import IconVerticalSwitch from "../../../assets/images/switch-vertical.svg";
import useClickOutside from "../../../hooks/useClickOutside";
import Button from "../../Common/Button";
import {useSelector, useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import {setGiveCurrency, setGetCurrency, setExchangeAmounts, executeExchange} from "../../../store/user-slice";
import {getCurrencyInfo, getGetCurrency, getGiveCurrency} from "../../../store/selectors";
import {COINS, rate, balanceOf, toNumber, formatAmount, formatPrice} from "../../../data/market";

// Coins that can be exchanged (crypto only)
const EXCHANGE_COINS = ['ETH', 'BTC', 'USDT', 'LTC', 'BNB', 'TRX'];

const CurrencySelect = ({selected, onSelect}) => {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    useClickOutside(ref, () => setOpen(false));

    return (
        <div className={styles.dropdownWrap} ref={ref}>
            <div onClick={() => setOpen(isOpen => !isOpen)}>
                <img src={COINS[selected].src} alt="" className={styles['currency-img']}/>
                <span>{COINS[selected].name}</span>
                <button type="button">
                    <img src={IconUp} alt="" className={`${!open ? styles['icon-flipped'] : ''}`}/>
                </button>
            </div>
            {open && <ul className={styles.dropdownList}>
                {EXCHANGE_COINS.map(code => (
                    <li key={code} onClick={() => { onSelect(code); setOpen(false); }}>
                        <img src={COINS[code].src} alt=""/>
                        <span>{COINS[code].name}</span>
                    </li>
                ))}
            </ul>}
        </div>
    );
};

const Exchange = () => {
    let subroute = useSubRoute();
    const dispatch = useDispatch();
    let navigate = useNavigate();

    const give = useSelector(getGiveCurrency);
    const get = useSelector(getGetCurrency);
    const currencyInfo = useSelector(getCurrencyInfo);

    const [amount, setAmount] = useState('');
    const [swapTurns, setSwapTurns] = useState(0);

    const giveAmount = toNumber(amount);
    const exchangeRate = rate(give, get);
    const getAmount = giveAmount * exchangeRate;
    const giveAvailable = balanceOf(currencyInfo, give);
    const getAvailable = balanceOf(currencyInfo, get);
    const notEnough = giveAmount > giveAvailable;
    const canExchange = giveAmount > 0 && !notEnough;

    const swap = () => {
        dispatch(setGiveCurrency(get));
        dispatch(setGetCurrency(give));
        setSwapTurns(turns => turns + 1);
    };

    // Picking the coin that's already on the other side swaps them
    const selectGive = (code) => (code === get ? swap() : dispatch(setGiveCurrency(code)));
    const selectGet = (code) => (code === give ? swap() : dispatch(setGetCurrency(code)));

    // Digits and one decimal point only
    const handleAmountChange = (e) => {
        setAmount(e.target.value.replace(',', '.').replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'));
    };

    const handleExchange = () => {
        if (!canExchange) return;
        dispatch(setExchangeAmounts({giveAmount, getAmount}));
        dispatch(executeExchange({give, get, giveAmount, getAmount}));
        setAmount('');
        navigate('/pro/exchange/warrant');
    };

    return (
        <div>
            <Header back text="Exchange" menu/>
            <div className={`${styles['exchange-wrap']} wrap`}>
                <NavLinks subroute={subroute} text1="Exchange" link1={'/pro/exchange'} text2="Spot" link2={'/pro/spot'}/>
                <div className={styles.mainWrap}>
                    <div className={`${styles['exchange-block']}`}>
                        <div className={`${styles['exchange-block__item']}`}>
                            <div className={`${styles['title-row']}`}>
                                <h2>Give</h2>
                                <h2>Spot balance {give}</h2>
                            </div>
                            <div>
                                <input className={`${styles['number']} ${styles['amount-input']}`} type="text"
                                       inputMode="decimal" placeholder="0.00" value={amount}
                                       onChange={handleAmountChange} aria-label={`Amount of ${give} to give`}/>
                                <CurrencySelect selected={give} onSelect={selectGive}/>
                            </div>
                            <div className={`${styles['availability-row']}`}>
                                {notEnough
                                    ? <p className={styles.error}>Not enough {give}: {formatAmount(giveAvailable)} available</p>
                                    : <p>
                                        {formatAmount(giveAvailable)} {give} available
                                        {giveAvailable > 0 && (
                                            <button type="button" className={styles.maxButton}
                                                    onClick={() => setAmount(String(giveAvailable))}>Max</button>
                                        )}
                                    </p>}
                            </div>
                        </div>
                        <div className={`${styles['exchange-block__item']}`}>
                            <div className={`${styles['title-row']}`}>
                                <h2>Get</h2>
                                <h2>Spot balance {get}</h2>
                            </div>
                            <div>
                                <span className={`${styles['number']} ${giveAmount > 0 ? styles['number--filled'] : ''}`}>
                                    {giveAmount > 0 ? formatAmount(getAmount) : '0.00'}
                                </span>
                                <CurrencySelect selected={get} onSelect={selectGet}/>
                            </div>
                            <div className={`${styles['availability-row']}`}>
                                <p>{formatAmount(getAvailable)} {get} available</p>
                            </div>
                        </div>
                        <button type="button" className={`${styles['switch-button']}`} onClick={swap}
                                aria-label="Swap currencies">
                            <img src={IconVerticalSwitch} alt="" style={{transform: `rotate(${swapTurns * 180}deg)`}}/>
                        </button>
                    </div>
                    <div className={styles.rateWrap}>
                        <p>1 {give} = {formatPrice(exchangeRate)} {get}</p>
                    </div>
                    <Button text="Exchange" handleClick={handleExchange} disabled={!canExchange}
                            className={!canExchange ? styles.disabledBtn : ''}/>
                </div>
            </div>
        </div>
    )
}

export default Exchange;
