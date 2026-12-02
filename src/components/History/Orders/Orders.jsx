import styles from "./Orders.module.scss";
import Header from "../../Common/Header/Header";
import NavLinks from "../../Common/NavLinks/NavLinks";
import useSubRoute from "../../../hooks/useSubRoute";
import PopUpLink from "../PopUpLink/PopUpLink";
import HistoryPopUpItem from "../../Common/HistoryPopUpItem/HistoryPopUpItem";
import EmptyList from "../../Common/EmptyList/EmptyList";
import React, {useState} from "react";
import {useSelector} from "react-redux";
import {getOrders} from "../../../store/selectors";
import {COINS, PAIRS} from "../../../data/market";
import FilterPopUp, {initialFilter, inRange} from "../FilterPopUp/FilterPopUp";

const PAIR_ITEMS = PAIRS.map(([base, quote]) => ({value: `${base}/${quote}`, src: COINS[base].src}));

const Orders = () => {
    let subroute = useSubRoute();
    const [popUp, setPopUp] = useState(false);
    const [filter, setFilter] = useState(initialFilter);
    const orders = useSelector(getOrders);

    const visible = orders.filter(order => {
        const isFiat = !!COINS[order.pair.split('/')[1]].fiat;
        if (filter.type !== 'All' && order.type !== filter.type.toLowerCase()) return false;
        if (!inRange(filter, order.time)) return false;
        if (filter.item) return order.pair === filter.item;
        if (filter.group === 'Crypto') return !isFiat;
        if (filter.group === 'Fiat') return isFiat;
        return true;
    });

    return (
        <div>
            <Header back text="History"/>
            <div className="wrap">
                <NavLinks subroute={subroute} text1="Orders" link1="/history/orders" text2="Transactions" link2="/history/transactions"/>
                <div className={styles.linkBlock}>
                    <PopUpLink text="Filter" open={() => setPopUp(true)}/>
                </div>
                <div className={styles.orderBlock}>
                    {visible.map(order => <HistoryPopUpItem key={order.id} order={order}/>)}
                    {visible.length === 0 && <EmptyList text="No orders match the filter"/>}
                </div>
            </div>
            <FilterPopUp isVisible={popUp} closePopUp={() => setPopUp(false)} filter={filter} setFilter={setFilter}
                         typeOptions={['All', 'Limit', 'Market']} itemsTitle="Currency pair" items={PAIR_ITEMS}/>
        </div>
    )
}

export default Orders;
