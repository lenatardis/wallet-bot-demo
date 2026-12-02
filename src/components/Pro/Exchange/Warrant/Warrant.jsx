import styles from "./Warrant.module.scss";
import {getExchangeAmounts} from "../../../../store/selectors";
import {useSelector} from "react-redux";
import IconArrow from "../../../../assets/images/arr-right.svg";
import {useNavigate} from "react-router-dom";
import {COINS, formatAmount} from "../../../../data/market";

const Warrant = () => {
    const {give, get, giveAmount, getAmount} = useSelector(getExchangeAmounts);
    let navigate = useNavigate();

    const src1 = COINS[give].src;
    const src2 = COINS[get].src;


    return (
        <div className={styles.warrantWrap}>
            <div className={styles.warrantHeader}>
                <span className={styles.arrowWrap} onClick={() => {navigate(-1);}}>
                    <img src={IconArrow} alt=""/>
                </span>
                <h2>Warrant is executed</h2>
            </div>
            <div className={styles.dashboardWrap}>
                <div className="wrap">
                    <div className={styles.exchangePanel}>
                        <div className={styles.imgRow}>
                            <img src={src1} alt=""/>
                            <span className={styles.line}></span>
                            <button>
                                <img src={IconArrow} alt=""/>
                            </button>
                            <span className={styles.line}></span>
                            <img src={src2} alt=""/>
                        </div>
                        <div className={`${styles.currencyTitle} ${styles.row}`}>
                            <span>{give}</span>
                            <span>{get}</span>
                        </div>
                        <div className={`${styles.row}`}>
                            <span>{formatAmount(giveAmount)}</span>
                            <span>{formatAmount(getAmount)}</span>
                        </div>
                    </div>
                    <div className={`${styles.panel} ${styles.statusPanel}`}>
                        <div className={styles.row}>
                            <span>Day</span>
                            <span>Today 23:14</span>
                        </div>
                        <div className={`${styles.row} ${styles.statusRow}`}>
                            <span>Status</span>
                            <span>Processing</span>
                        </div>
                    </div>
                    <div className={styles.panel}>
                        <div className={`${styles.row} ${styles.commisionRow}`}>
                            <span>Commission</span>
                            <span>0 {give} (0.00$)</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Warrant;