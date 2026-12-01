import React, {useState} from "react";
import styles from "./DemoBanner.module.scss";

const STORAGE_KEY = "demo-banner-dismissed";

const DemoBanner = () => {
    const [visible, setVisible] = useState(() => {
        try {
            return sessionStorage.getItem(STORAGE_KEY) !== "1";
        } catch {
            return true;
        }
    });

    if (!visible) return null;

    const dismiss = () => {
        try {
            sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
            /* storage unavailable — just hide for this render */
        }
        setVisible(false);
    };

    return (
        <div className={styles.banner} role="note">
            <span className={styles.badge}>Demo</span>
            <span className={styles.text}>All balances, transactions and addresses are fictional</span>
            <button type="button" className={styles.close} onClick={dismiss} aria-label="Hide demo notice">
                ×
            </button>
        </div>
    );
};

export default DemoBanner;
