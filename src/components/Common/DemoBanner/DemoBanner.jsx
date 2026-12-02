import React from "react";
import styles from "./DemoBanner.module.scss";

// Always visible, fixed height ($banner_height): page layouts subtract it from var(--app-height).
const DemoBanner = () => (
    <div className={styles.banner} role="note">
        <span className={styles.badge}>Demo</span>
        <span className={`${styles.text} ${styles.long}`}>All balances, transactions and addresses are fictional</span>
        <span className={`${styles.text} ${styles.short}`}>All data here is fictional</span>
    </div>
);

export default DemoBanner;
