import styles from "./Transactions.module.scss";
import historyStyles from "../History.module.scss";
import Header from "../../Common/Header/Header";
import NavLinks from "../../Common/NavLinks/NavLinks";
import useSubRoute from "../../../hooks/useSubRoute";
import React, {useState} from "react";
import {useSelector} from "react-redux";
import RadioButton from "../../Common/RadioButton/RadioButton";
import EmptyList from "../../Common/EmptyList/EmptyList";
import PopUpLink from "../PopUpLink/PopUpLink";
import ListItem from "./ListItem";
import {getTransactions} from "../../../store/selectors";
import {COINS} from "../../../data/market";
import FilterPopUp, {initialFilter, inRange} from "../FilterPopUp/FilterPopUp";

const COIN_ITEMS = Object.entries(COINS).filter(([, c]) => !c.fiat).map(([code, c]) => ({value: code, src: c.src}));

const Transactions = () => {
    let subroute = useSubRoute();
    const [popUp, setPopUp] = useState(false);
    // The quick row (All / Send / Receive) and the popup's Type share filter.type
    const [filter, setFilter] = useState(initialFilter);
    const transactions = useSelector(getTransactions);

    const visible = transactions.filter(tx => {
        if (filter.type !== 'All' && tx.kind !== filter.type.toLowerCase()) return false;
        if (!inRange(filter, tx.time)) return false;
        if (filter.item) return tx.coin === filter.item;
        if (filter.group === 'Fiat') return !!COINS[tx.coin].fiat;
        if (filter.group === 'Crypto') return !COINS[tx.coin].fiat;
        return true;
    });

    return (
        <div>
            <Header back text="History"/>
            <div className="wrap">
                <NavLinks subroute={subroute} text1="Orders" link1="/history/orders" text2="Transactions"
                          link2="/history/transactions"/>
                <div className={historyStyles.row}>
                    {['All', 'Send', 'Receive'].map(value => (
                        <RadioButton key={value} name="tx_kind" value={value} selected={filter.type}
                                     onSelect={type => setFilter({...filter, type})}/>
                    ))}
                </div>
                <div className={styles.linkBlock}>
                    <PopUpLink text="Filter" open={() => setPopUp(true)}/>
                </div>
                <div className={styles.transactionsBlock}>
                    {visible.map(tx => <ListItem key={tx.id} transaction={tx}/>)}
                    {visible.length === 0 && <EmptyList text="No transactions match the filter"/>}
                </div>
            </div>
            <FilterPopUp isVisible={popUp} closePopUp={() => setPopUp(false)} filter={filter} setFilter={setFilter}
                         typeOptions={['All', 'Send', 'Receive', 'Exchange']} itemsTitle="Currency" items={COIN_ITEMS}/>
        </div>
    )
}

export default Transactions;
