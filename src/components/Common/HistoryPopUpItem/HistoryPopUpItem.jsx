import styles from "./HistoryPopUpItem.module.scss";
import IconBin from "../../../assets/images/bin.svg";
import {formatAmount, formatPrice} from "../../../data/market";
import {formatDate} from "../../../data/history";

const STATUS = {
    filled: {label: 'Filled', className: 'accepted'},
    open: {label: 'Open', className: 'open'},
    cancelled: {label: 'Cancelled', className: 'cancelled'},
};

// One Spot order. onCancel shows the bin (open orders only).
const HistoryPopUpItem = ({order, showType = true, onCancel}) => {
    const {pair, side, type, status, amount, price, time} = order;
    const [base, quote] = pair.split('/');
    const {date, time: clock} = formatDate(time);
    const badge = STATUS[status];

    return (
        <div className={styles.item}>
            <div className={styles.titleRow}>
                <div>
                    <h2>{pair}</h2>
                    {badge && <span className={styles[badge.className]}>{badge.label}</span>}
                </div>
                <div>
                    <span>{date}</span>
                    <span>{clock}</span>
                </div>
            </div>
            <div className={`${styles.infoBlock} ${showType ? styles.orderInfoBlock : ''}`}>
                <div>
                    <div>
                        <h3>Side</h3>
                        <p className={side === 'Sell' ? styles.sell : ''}>{side}</p>
                    </div>
                    {showType && (
                        <div>
                            <h3>Type</h3>
                            <p>{type.charAt(0).toUpperCase() + type.slice(1)}</p>
                        </div>
                    )}
                    <div>
                        <h3>Amount</h3>
                        <p>{formatAmount(amount)} {base}</p>
                    </div>
                    <div>
                        <h3>Order price</h3>
                        <p>{formatPrice(price)} {quote}</p>
                    </div>
                </div>
                {onCancel &&
                    <button type="button" onClick={onCancel} aria-label={`Cancel ${pair} order`}>
                        <img src={IconBin} alt=""/>
                    </button>
                }
            </div>
        </div>
    )
}

export default HistoryPopUpItem;
