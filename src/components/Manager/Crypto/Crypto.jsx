import styles from "../Manager.module.scss";
import Header from "../../Common/Header/Header";
import useSubRoute from "../../../hooks/useSubRoute";
import NavLinks from "../../Common/NavLinks/NavLinks";
import ListItem from "../../Common/ListItem/ListItem";
import React from "react";
import {balanceRows} from "../../../data/market";
import {getCurrencyInfo} from "../../../store/selectors";
import {useSelector} from "react-redux";

const Crypto = () => {
    let subroute = useSubRoute();

    const cryptoCurrencies = balanceRows(useSelector(getCurrencyInfo));
    return (
        <div>
            <Header back text="Manager" menu/>
            <div className="wrap">
                <NavLinks subroute={subroute} text1="Crypto" link1={'/manager/crypto'} text2="Fiat"
                          link2={'/manager/fiat'}/>
                <div className={styles.innerWrap}>
                    <div className={styles.listWrap}>
                        {
                            cryptoCurrencies.map(({name, value, value2, src}, index) => (
                                <ListItem key={index} name={name} value={value} value2={value2}
                                          src={src} onClick={null}/>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Crypto;