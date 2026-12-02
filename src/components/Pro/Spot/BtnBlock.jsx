import styles from "../Pro.module.scss";
import React from "react";
import Button from "../../Common/Button";
import {showDemoNotice} from "../../Common/DemoNotice/DemoNotice";

// Order summary for the current slider position and price
const BtnBlock = ({option, priceType, base, quote, price, quantity, total}) => {
    const isBuy = option === "Buy";
    const priceText = priceType === "Limit"
        ? `at Limit Price of ${price} ${quote}`
        : `at Market Price of ~ ${price} ${quote}`;

    return (
        <div className={`${styles['btn-block']}`}>
            <p>{option} ~ {quantity} {base} for {total} {quote}
                <span>{priceText}</span>
            </p>
            <Button text={`${option} ${base}/${quote}`} className={styles[isBuy ? 'buy-btn' : 'sell-btn']}
                    handleClick={() => showDemoNotice()}/>
        </div>
    )
}

export default BtnBlock;
