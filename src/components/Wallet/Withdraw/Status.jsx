import styles from "./Status.module.scss";
import {useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import IconArrow from "../../../assets/images/arr-right.svg"
import {
    getAddressToWithdraw,
    getAmountToWithdraw,
    getCurrencyToWithdrawInfo,
    getCurrencyToWithdrawNetwork
} from "../../../store/selectors";
import React from "react";
import Button from "../../Common/Button";
import CurrencyPanel from "./CurrencyPanel";
import CopyItem from "../../Common/CopyItem/CopyItem";
import {showDemoNotice} from "../../Common/DemoNotice/DemoNotice";
import {COINS, format, formatAmount} from "../../../data/market";

const Status = () => {
    let {name} = useSelector(getCurrencyToWithdrawInfo) ?? {};
    let amount = useSelector(getAmountToWithdraw);
    // USD value of the amount plus a ~3 USD commission, paid in the coin
    const usdPrice = COINS[name]?.usd ?? 1;
    const commission = 3 / usdPrice;
    let total = format((parseFloat(amount) || 0) * usdPrice + 3, 2);
    let selectedNetwork = useSelector(getCurrencyToWithdrawNetwork);
    let address = useSelector(getAddressToWithdraw);
    let navigate = useNavigate();
    let date = 'Today 23:14';
    let status = 'Processing';
    let id = 'a2f75a5af987dgdggdjjdjdjdj347cbbdfa8';

    return (
        <div className={styles.authenticatorWrap}>
            <div className={styles.authenticatorHeader}>
                <span className={styles.arrowWrap} onClick={() => {
                    navigate(-1);
                }}>
                    <img src={IconArrow} alt=""/>
                </span>
                <h2>{name} {selectedNetwork}</h2>
            </div>
            <div className={styles.dashboardWrap}>
                <div className="wrap">
                    <CurrencyPanel text1={amount} text2={total}/>
                    <div className={styles.infoBlock}>
                        <div>
                            <span>Time</span>
                            <span>{date}</span>
                        </div>
                        <div>
                            <span>Status</span>
                            <span className={styles.status}>{status}</span>
                        </div>
                        <div>
                            <span>Wallet</span>
                            <span>{address.length > 12 ? `${address.slice(0, 5)}...${address.slice(-5)}` : address || '—'}</span>
                        </div>
                    </div>
                    <div className={styles.infoBlock}>
                        <div className={styles.commissionRow}>
                            <span>Commission</span>
                            <span>{formatAmount(commission)} {name} (3.00$)</span>
                        </div>
                    </div>
                    <div className={styles.copyBlock}>
                        <div>
                            <p>TxID</p>
                            <p>{id.slice(0, 12) + '...' + id.slice(id.length - 10, id.length)}</p>
                        </div>
                        <CopyItem code={id}/>
                    </div>
                    <Button text="View on block explorer" className={styles.btn} handleClick={() => showDemoNotice()} transparent/>
                </div>
            </div>
        </div>
    )
}

export default Status;