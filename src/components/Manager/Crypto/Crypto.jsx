import styles from "../Manager.module.scss";
import Header from "../../Common/Header/Header";
import useSubRoute from "../../../hooks/useSubRoute";
import NavLinks from "../../Common/NavLinks/NavLinks";
import ListItem from "../../Common/ListItem/ListItem";
import React from "react";
import {balanceRows} from "../../../data/market";
import {getCurrencyInfo} from "../../../store/selectors";
import {useDispatch, useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import {setSelectedCurrency} from "../../../store/user-slice";

const Crypto = () => {
    let subroute = useSubRoute();

    const cryptoCurrencies = balanceRows(useSelector(getCurrencyInfo));
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const openWallet = (code) => {
        dispatch(setSelectedCurrency(code));
        navigate('/wallet/currency');
    };
    return (
        <div>
            <Header back text="Manager" menu/>
            <div className="wrap">
                <NavLinks subroute={subroute} text1="Crypto" link1={'/manager/crypto'} text2="Fiat"
                          link2={'/manager/fiat'}/>
                <div className={styles.innerWrap}>
                    <div className={styles.listWrap}>
                        {
                            cryptoCurrencies.map(({name, abbr, value, value2, src}, index) => (
                                <ListItem key={index} name={name} value={value} value2={value2}
                                          src={src} handleClick={() => openWallet(abbr ?? name)}/>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Crypto;