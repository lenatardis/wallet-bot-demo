import styles from "./Wallet.module.scss";
import Header from "../../Common/Header/Header";
import RadioButton from "../../Common/RadioButton/RadioButton";
import React, {useMemo, useState} from "react";
import LinkButton from "../Common/Link/Link";
import SearchInput from "../../Common/Search/Search";
import TextCheckBox from "../Common/TextCheckBox/TextCheckBox";
import CurrencyBlock from "../Common/CurrencyBlock/CurrencyBlock";
import EmptyList from "../../Common/EmptyList/EmptyList";
import {setSelectedCurrency} from "../../../store/user-slice";
import {useSelector, useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import {getCurrencyInfo} from "../../../store/selectors";

const Wallet = () => {
    const [selectedOption1, setSelectedOption1] = useState('All');
    const [searchInputValue, setSearchInputValue] = useState('');
    const [selectedOption2, setSelectedOption2] = useState(false);

    const dispatch = useDispatch();
    let navigate = useNavigate();

    const currencyInfo = useSelector(getCurrencyInfo);

    // All demo currencies are crypto, so "Fiat" shows the empty state.
    const filteredArray = useMemo(() => {
        const query = searchInputValue.trim().toLowerCase();
        return currencyInfo.filter(el =>
            selectedOption1 !== 'Fiat' &&
            (!query || el.name.toLowerCase().includes(query)) &&
            (!selectedOption2 || parseFloat(String(el.balance).replace(/,/g, '')) !== 0)
        );
    }, [currencyInfo, searchInputValue, selectedOption1, selectedOption2]);

    const radioButtonInfo = {
        option_1: [
            {name: "option_1", value: "All"},
            {name: "option_1", value: "Crypto"},
            {name: "option_1", value: "Fiat"},
        ]
    }

    const linkInfo = [
        {name: "Deposit", src: "/wallet/deposit"},
        {name: "Withdraw", src: "/wallet/withdraw"},
        {name: "Exchange", src: "/pro/exchange"},
    ]


    const toggleSelectedOption2 = () => {
        setSelectedOption2(selected => !selected);
    };

    const navigateLink = (currencyName) => {
        let currency = currencyInfo.find((el) => el.name === currencyName);
        dispatch(setSelectedCurrency(currency.name));
        navigate('/wallet/currency');
    }

    return (
        <div>
            <Header back text="Wallet" menu/>
            <div className="wrap">
                <div className={`${styles.row} ${styles.linkRow}`}>
                    {
                        linkInfo.map(({name, src}, index) => (
                            <LinkButton key={index} title={name} src={src}/>
                        ))
                    }
                </div>
                <div className={styles.row}>
                    {
                        radioButtonInfo.option_1.map(({name, value}) => (
                            <RadioButton key={value} name={name} value={value} selected={selectedOption1}
                                         onSelect={setSelectedOption1} inner/>
                        ))
                    }
                </div>
                <div className={styles.searchRow}>
                    <SearchInput name="wallet_search" value={searchInputValue} onSearch={setSearchInputValue}/>
                    <TextCheckBox name="wallet_hide_zero" onSelect={toggleSelectedOption2} selected={selectedOption2}
                                  text="Hide zero balance"/>
                </div>
                <div className={styles.currencyWrap}>
                    {
                        filteredArray.map(({name, commercial, warrants, balance, src}) => (
                            <CurrencyBlock key={name} name={name} commercial={commercial} warrants={warrants}
                                           balance={balance} src={src} handleClick={() => navigateLink(name)}/>
                        ))
                    }
                    {filteredArray.length === 0 && <EmptyList/>}
                </div>
            </div>
        </div>
    )
}

export default Wallet;