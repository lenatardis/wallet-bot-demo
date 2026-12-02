import styles from "./PreviewPopUp.module.scss";
import ClosePopUp from "../../../Common/ClosePopUp/ClosePopUp";
import {useSelector} from "react-redux";
import {
    getAddressToWithdraw,
    getAmountToWithdraw,
    getCurrencyToWithdrawInfo,
    getCurrencyToWithdrawNetwork
} from "../../../../store/selectors";
import IconArrow from "../../../../assets/images/arr_down.svg";
import React from "react";
import Button from "../../../Common/Button";
import {useNavigate} from "react-router-dom";
import CurrencyPanel from "../CurrencyPanel";
import {COINS, format, formatAmount} from "../../../../data/market";

const PreviewPopUp = ({closePopUp, isVisible}) => {
    let amount = useSelector(getAmountToWithdraw);
    let {name} = useSelector(getCurrencyToWithdrawInfo) ?? {};
    // USD value of the amount plus a ~3 USD commission, paid in the coin
    const usdPrice = COINS[name]?.usd ?? 1;
    const commission = 3 / usdPrice;
    let total = format((parseFloat(amount) || 0) * usdPrice + 3, 2);
    let selectedNetwork = useSelector(getCurrencyToWithdrawNetwork);
    let address = useSelector(getAddressToWithdraw);
    let navigate = useNavigate();

    let handleNavigation = () => {
        navigate('/wallet/withdraw/authenticator');
    }

    return (
        <div
            className={`${styles['preview-popup']} ${styles['bottom-popup']} ${isVisible ? styles['popup-show'] : ''}`}>
            <div className="resize">
                <div className="wrap">
                    <ClosePopUp close={closePopUp}/>
                    <div className={`${styles['preview-popup__inner-wrap']}`}>
                        <CurrencyPanel light text1={amount} text2={total}/>
                        <div className={styles.infoBlock}>
                            <div>
                                <span>Network</span>
                                <span className={styles.info}>
                                    <span>{name}</span>
                                    <span className={styles.networkWrap}>
                                        <span>{selectedNetwork}</span>
                                    </span>
                                </span>
                            </div>
                            <p>Sent</p>
                            <p>Telegram bot (TYSjTck…L46GuWH)</p>
                            <p>
                                <span className={styles.arrowWrap}><img src={IconArrow} alt=""/></span>
                            </p>
                            <p>{address.slice(0, 5) + '...' + address.slice(address.length - 2, address.length)}</p>
                        </div>
                        <div className={styles.totalBlock}>
                            <div>
                                <span>Commission</span>
                                <span>{formatAmount(commission)} {name} (3.00$)</span>
                            </div>
                            <div>
                                <span>Total</span>
                                <span className={styles.total}>= {total}$</span>
                            </div>
                        </div>
                        <Button text="Verify/enter" className={styles.btn} handleClick={handleNavigation}/>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PreviewPopUp;