import styles from "../Pro.module.scss";
import React from "react";
import Button from "../../Common/Button";
import {showDemoNotice} from "../../Common/DemoNotice/DemoNotice";

// Order summary for the current slider position and price
const BtnBlock = ({option, priceType, price, quantity, total}) => {
    const isBuy = option === "Buy";
    const priceText = priceType === "Limit"
        ? `at Limit Price of ${price || 0} EUR`
        : `at Market Price of ~ ${price} EUR`;

    return (
        <div className={`${styles['btn-block']}`}>
            <p>{option} ~ {quantity} USDT for {total} EUR
                <span>{priceText}</span>
            </p>
            <Button text={`${option} USDT/EUR`} className={styles[isBuy ? 'buy-btn' : 'sell-btn']}
                    handleClick={() => showDemoNotice()}/>
        </div>
    )
}

export default BtnBlock;
