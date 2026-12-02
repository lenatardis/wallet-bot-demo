import styles from "./HistoryPopUp.module.scss";
import React from "react";
import {useDispatch, useSelector} from "react-redux";
import HistoryPopUpItem from "../../../Common/HistoryPopUpItem/HistoryPopUpItem";
import ClosePopUp from "../../../Common/ClosePopUp/ClosePopUp";
import EmptyList from "../../../Common/EmptyList/EmptyList";
import {getOrders} from "../../../../store/selectors";
import {cancelOrder} from "../../../../store/user-slice";

// "Open orders": orders waiting to fill, with a bin to cancel them.
// "Orders' history": filled and cancelled orders.
const HistoryPopUp = ({closePopUp, isVisible, mode}) => {
    const dispatch = useDispatch();
    const showOpen = mode === 'Open orders';
    const orders = useSelector(getOrders).filter(o => (o.status === 'open') === showOpen);

    return (
        <div
            className={`${styles['history-popup']} ${styles['bottom-popup']} ${isVisible ? styles['popup-show'] : ''}`}>
            <div className="resize">
                <div className={`wrap ${styles['history-popup__wrap']}`}>
                    <ClosePopUp close={closePopUp}/>
                    <div className={`${styles['history-popup__scrollable-wrap']}`}>
                        {
                            orders.map(order => (
                                <HistoryPopUpItem key={order.id} order={order} showType={false}
                                                  onCancel={showOpen ? () => dispatch(cancelOrder(order.id)) : undefined}/>
                            ))
                        }
                        {orders.length === 0 && (
                            <EmptyList text={showOpen ? "No open orders" : "No orders yet"}/>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HistoryPopUp;
