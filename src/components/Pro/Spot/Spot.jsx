import styles from "../Pro.module.scss";
import Header from "../../Common/Header/Header";
import useSubRoute from "../../../hooks/useSubRoute";
import NavLinks from "../../Common/NavLinks/NavLinks";
import IconSelect from "../../../assets/images/select.svg";
import React, {useEffect, useState} from "react";
import RadioButton from "../../Common/RadioButton/RadioButton";
import MarketPrice from "./MarketPrice";
import BtnBlock from "./BtnBlock";
import HistoryPopUp from "./HistoryPopUp/HistoryPopUp";
import CurrencyPopUp from "./CurrencyPopUp/CurrencyPopUp";
import CustomRange from "./CustomRange/CustomRange";
import {useDispatch, useSelector} from "react-redux";
import {placeOrder} from "../../../store/user-slice";
import {showDemoNotice} from "../../Common/DemoNotice/DemoNotice";
import {getCurrencyInfo} from "../../../store/selectors";
import {COINS, PAIRS, rate, balanceOf, toNumber, formatIn, formatPrice, formatAmount, plainPrice} from "../../../data/market";
import useStoredState from "../../../hooks/useStoredState";

const Spot = () => {
    let subroute = useSubRoute();
    const [selectedOption1, setSelectedOption1] = useState('Buy');
    const [selectedOption2, setSelectedOption2] = useState('Market');
    const [selectedOption3, setSelectedOption3] = useState('');
    const [historyPopUp, setHistoryPopUp] = useState(false);
    const [currencyPopUp, setCurrencyPopUp] = useState(false);
    const [percent, setPercent] = useState(0);
    const [pair, setPair] = useStoredState('spot-pair', ['ETH', 'USDT'],
        saved => PAIRS.some(([b, q]) => b === saved[0] && q === saved[1]));
    const [base, quote] = pair;
    const marketPrice = rate(base, quote);
    const [limitPrice, setLimitPrice] = useState(() => plainPrice(marketPrice));
    const currencyInfo = useSelector(getCurrencyInfo);


    useEffect(() => {
        if (historyPopUp) {
            document.body.classList.add('noscroll');
        } else {
            document.body.classList.remove('noscroll');
        }

        return () => {
            document.body.classList.remove('noscroll');
        };
    }, [historyPopUp]);

    const radioButtonInfo = {
        option_1: [
            {name: "option1", value: "Buy"},
            {name: "option1", value: "Sell"},
        ],
        option_2: [
            {name: "option2", value: "Market"},
            {name: "option2", value: "Limit"}
        ],
        option_3: [
            {name: "option3", value: "Open orders"},
            {name: "option3", value: "Orders' history"}
        ]
    };

    const handleSelectOption3 = (value) => {
        setSelectedOption3(value);
        setHistoryPopUp(historyPopUp => !historyPopUp);
    }

    const closeHistoryPopUp = () => {
        setHistoryPopUp(false);
        setSelectedOption3('');
    }

    const openCurrencyPopUp = () => {
        setCurrencyPopUp(true);
    }

    const closeCurrencyPopUp = () => {
        setCurrencyPopUp(false);
    }

    const selectPair = (newPair) => {
        setPair(newPair);
        setLimitPrice(plainPrice(rate(newPair[0], newPair[1])));
    }

    const updatePercent = (value) => {
        setPercent(value.toFixed(0));
    }

    // Limit price: digits and one decimal point only
    const handleLimitPriceChange = (value) => {
        const cleaned = value.replace(',', '.').replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
        setLimitPrice(cleaned);
    }

    const isLimit = selectedOption2 === 'Limit';
    const isBuy = selectedOption1 === 'Buy';
    const price = isLimit ? toNumber(limitPrice) : marketPrice;
    const share = parseInt(percent) / 100;

    // Buy spends the quote currency, Sell spends the base currency
    const balanceCoin = isBuy ? quote : base;
    const balance = balanceOf(currencyInfo, balanceCoin);
    const total = isBuy ? balance * share : balance * share * price;
    const quantity = isBuy ? (price > 0 ? total / price : 0) : balance * share;

    const dispatch = useDispatch();
    const submitOrder = () => {
        if (COINS[quote].fiat) {
            showDemoNotice("Fiat trading isn't available in the demo");
            return;
        }
        if (!(quantity > 0)) {
            showDemoNotice("Choose an amount with the slider");
            return;
        }
        dispatch(placeOrder({pair: `${base}/${quote}`, side: selectedOption1, type: isLimit ? 'limit' : 'market', amount: quantity, price}));
        showDemoNotice(isLimit
            ? `Limit order placed: see Open orders`
            : `${isBuy ? 'Bought' : 'Sold'} ${formatAmount(quantity)} ${base}`);
    };

    return (
        <div>
            <Header back text="Exchange" menu/>
            <div className="wrap">
                <NavLinks subroute={subroute} text1="Exchange" link1={'/pro/exchange'} text2="Spot"
                          link2={'/pro/spot'}/>
                <div className={`${styles['row']} ${styles['main-row']}`}>
                    <span onClick={openCurrencyPopUp}>
                        <img src={COINS[base].src} alt="" className={styles['pair-icon']}/>
                        <span>{base}/{quote}</span>
                        <span>{formatPrice(marketPrice)}</span>
                        <img src={IconSelect} alt=""/>
                    </span>
                    {
                        radioButtonInfo.option_1.map(({name, value}) => (
                            <RadioButton key={value} name={name} value={value} selected={selectedOption1}
                                         onSelect={setSelectedOption1}/>
                        ))
                    }
                </div>
                <div className={`${styles['row']} ${styles['ml-row']}`}>
                    {
                        radioButtonInfo.option_2.map(({name, value}) => (
                            <RadioButton key={value} name={name} value={value} selected={selectedOption2}
                                         onSelect={setSelectedOption2}/>
                        ))
                    }
                </div>
                <MarketPrice title={`${selectedOption2} price`} currency={quote}
                             value={isLimit ? limitPrice : formatPrice(marketPrice)}
                             onChange={isLimit ? handleLimitPriceChange : undefined}/>
                <div className={`${styles.row} ${styles.totalRow}`}>
                    <MarketPrice title="Quantity" currency={base} value={formatAmount(quantity)}/>
                    <MarketPrice title="Total" currency={quote} value={formatIn(quote, total)}/>
                </div>
                <CustomRange updateRangeValue={(value) => updatePercent(value)}/>
                <div className={styles.balance}>
                    <span>Available balance</span>
                    <span>{formatAmount(balance)} {balanceCoin}</span>
                </div>
                <BtnBlock option={selectedOption1} priceType={selectedOption2} base={base} quote={quote}
                          price={formatPrice(price)}
                          quantity={formatAmount(quantity)} total={formatIn(quote, total)} onSubmit={submitOrder}/>
                <div className={`${styles['row']} ${styles['order-row']}`}>
                    {
                        radioButtonInfo.option_3.map(({name, value}) => (
                            <RadioButton key={value} name={name} value={value} selected={selectedOption3}
                                         onSelect={() => handleSelectOption3(value)}/>
                        ))
                    }
                </div>
                <HistoryPopUp closePopUp={closeHistoryPopUp} isVisible={historyPopUp} mode={selectedOption3}/>
                <CurrencyPopUp closePopUp={closeCurrencyPopUp} isVisible={currencyPopUp}
                               selectedPair={pair} onSelectPair={selectPair}/>
            </div>
        </div>
    )
}

export default Spot;