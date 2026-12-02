import styles from "./ListItem.module.scss";
import IconUp from "../../../assets/images/green_arr.svg";
import IconDown from "../../../assets/images/red_arr.svg";
import {formatAmount} from "../../../data/market";
import {formatDate, shortAddress} from "../../../data/history";

const ListItem = ({transaction}) => {
    const {counterparty, amount, coin, time} = transaction;
    const {date, time: clock} = formatDate(time);
    const value = `${amount < 0 ? '-' : '+'}${formatAmount(Math.abs(amount))} ${coin}`;

    return (
        <div className={styles.listItem}>
            <div className={styles.mainRow}>
                <div>
                    <img src={amount < 0 ? IconUp : IconDown} alt=""/>
                    <span>{shortAddress(counterparty)}</span>
                </div>
                <span>{value}</span>
            </div>
            <div className={styles.dateRow}>
                <span>{date}</span>
                <span>{clock}</span>
            </div>
        </div>
    )
}

export default ListItem;
