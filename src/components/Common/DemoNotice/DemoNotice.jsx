import React, {useEffect, useState} from "react";
import styles from "./DemoNotice.module.scss";

const EVENT = "demo-notice";

// Call from any button that has no backend behind it.
export const showDemoNotice = (text = "Not available in the demo") => {
    window.dispatchEvent(new CustomEvent(EVENT, {detail: text}));
};

// Mounted once in Layout; shows a short toast for each showDemoNotice() call.
const DemoNotice = () => {
    const [notice, setNotice] = useState(null);

    useEffect(() => {
        let timer;
        const onNotice = (e) => {
            clearTimeout(timer);
            setNotice({text: e.detail, key: Date.now()});
            timer = setTimeout(() => setNotice(null), 2200);
        };
        window.addEventListener(EVENT, onNotice);
        return () => {
            window.removeEventListener(EVENT, onNotice);
            clearTimeout(timer);
        };
    }, []);

    if (!notice) return null;

    return (
        <div key={notice.key} className={styles.notice} role="status">
            <span className={styles.badge}>Demo</span>
            <span>{notice.text}</span>
        </div>
    );
};

export default DemoNotice;
