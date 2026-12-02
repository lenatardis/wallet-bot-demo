import styles from "../Manager.module.scss";
import Header from "../../Common/Header/Header";
import useSubRoute from "../../../hooks/useSubRoute";
import NavLinks from "../../Common/NavLinks/NavLinks";
import EmptyList from "../../Common/EmptyList/EmptyList";
import React from "react";

const Fiat = () => {
    let subroute = useSubRoute();

    return (
        <div>
            <Header back text="Manager" menu/>
            <div className="wrap">
                <NavLinks subroute={subroute} text1="Crypto" link1={'/manager/crypto'} text2="Fiat"
                          link2={'/manager/fiat'}/>
                <div className={styles.innerWrap}>
                    <div className={styles.listWrap}>
                        <EmptyList text="No fiat accounts in the demo wallet"/>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Fiat;