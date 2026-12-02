import React from 'react';
import styles from "./Header.module.scss";
import {Link} from "react-router-dom";
import IconAccount from '../../assets/images/account.svg';
import IconQr from '../../assets/images/qr_icon.svg';
import {useTelegram} from "../../hooks/useTelegram";
import {showDemoNotice} from "../Common/DemoNotice/DemoNotice";

const Header = ({qr}) => {

    const {tg} = useTelegram();

    let id;
    if (typeof tg.initDataUnsafe === 'string') {
        let initData = JSON.parse(tg.initDataUnsafe);
        id = initData?.user?.id;
    } else {
        id = tg.initDataUnsafe?.user?.id;
    }

    let scanParams = {
        text: "Please scan your QR code here."
    };

    function onQrScanned(text) {
        return true;
    }

    const handleScanner = () => {
        if (tg && typeof tg.showScanQrPopup === 'function') {
            try {
                tg.showScanQrPopup(scanParams, onQrScanned);
            } catch (error) {
                // Outside Telegram the method exists but isn't supported
                showDemoNotice("QR scanner works only inside Telegram");
            }
        } else {
            showDemoNotice("QR scanner works only inside Telegram");
        }
    }


    return (
        <div className={styles.header}>
            <div>
                <Link to="/account" className={`${styles['icon-wrap']} ${styles['icon-account']}`}>
                    <img src={IconAccount} alt="account"/>
                </Link>
                <p>ID: {id}</p>
            </div>
            {qr && <a className={`${styles['icon-wrap']} ${styles['icon-qr']}`} onClick={handleScanner}>
                <img src={IconQr} alt="account"/>
            </a>}
        </div>
    );
};

export default Header;
