import React from 'react';
import styles from "./MenuItem.module.scss";
import IconArrRight from "../../../assets/images/arr-right.svg";
import {Link} from "react-router-dom";
import {showDemoNotice} from "../DemoNotice/DemoNotice";

// Without a url the item has no page in the demo, so it shows the demo notice.
const MenuItem = ({name, url}) => {
    const content = (
        <>
            <span>{name}</span>
            <img src={IconArrRight} alt=""/>
        </>
    );

    if (!url) {
        return (
            <button type="button" className={`${styles['menu-item']} ${styles['menu-item--button']}`}
                    onClick={() => showDemoNotice()}>
                {content}
            </button>
        );
    }

    return (
        <Link className={`${styles['menu-item']}`} to={url}>
            {content}
        </Link>
    );
};

export default MenuItem;
