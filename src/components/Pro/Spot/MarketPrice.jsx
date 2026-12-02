import styles from "../Pro.module.scss";
import React from "react";

// Read-only value, or an input when onChange is given (limit price)
const MarketPrice = ({title, currency, value, onChange}) => {
    return (
        <div className={`${styles['market-price']}`}>
            <div>
                <span>{title}</span>
                <span>{currency}</span>
            </div>
            <p>
                <span>{onChange ? '' : '≈'}</span>
                {onChange
                    ? <input className={styles['price-input']} type="text" inputMode="decimal" value={value}
                             onChange={(e) => onChange(e.target.value)} aria-label={title}/>
                    : <span>{value}</span>}
            </p>
        </div>
    )
}
export default MarketPrice;
