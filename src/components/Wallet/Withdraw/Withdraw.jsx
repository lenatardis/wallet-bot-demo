import styles from "../Common/Transactions/Transactions.module.scss";
import Header from "../../Common/Header/Header";
import ListItem from "../../Common/ListItem/ListItem";
import SearchInput from "../../Common/Search/Search";
import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {setCurrencyToWithdraw, setCurrencyToWithdrawNetwork} from "../../../store/user-slice";
import {useNavigate} from "react-router-dom";
import PopUp from "../Common/Transactions/Popup/Popup";
import EmptyList from "../../Common/EmptyList/EmptyList";
import {balanceRows} from "../../../data/market";
import {getCurrencyInfo} from "../../../store/selectors";

const Withdraw = () => {
    const [searchInputValue, setSearchInputValue] = useState('');
    const [networkPopUp, setNetworkPopUp] = useState(false);
    const [selectedNetwork, setSelectedNetwork] = useState('');
    const [shouldNavigate, setShouldNavigate] = useState(false);

    let dispatch = useDispatch();
    let navigate = useNavigate();

    const cryptoCurrencies = balanceRows(useSelector(getCurrencyInfo));

    const query = searchInputValue.trim().toLowerCase();
    const filteredCurrencies = cryptoCurrencies.filter(({name, abbr}) =>
        !query || name.toLowerCase().includes(query) || (abbr && abbr.toLowerCase().includes(query)));

    const handleClick = (name, abbr) => {
        dispatch(setCurrencyToWithdraw(abbr ?? name));
        setNetworkPopUp(true);
    }

    const closeNetworkPopUp = () => {
        setNetworkPopUp(false);
    }

    useEffect(() => {
        if (networkPopUp) {
            document.body.classList.add('noscroll');
        } else {
            document.body.classList.remove('noscroll');
        }

        return () => {
            document.body.classList.remove('noscroll');
        };
    }, [networkPopUp]);

    const handleNetworkChange = (network) => {
        setSelectedNetwork(network);
        dispatch(setCurrencyToWithdrawNetwork(network));
        setShouldNavigate(true);
    }

    useEffect(() => {
        let timer;
        if (shouldNavigate) {
            timer = setTimeout(() => {
                navigate('/wallet/withdraw/currency');
                setShouldNavigate(false);
            }, 1000);
        }

        return () => clearTimeout(timer);
    }, [shouldNavigate]);

    return (
        <div>
            <Header back text="Withdraw" menu/>
            <div className="wrap">
                <div className={styles.innerWrap}>
                    <SearchInput name="withdraw_search" value={searchInputValue} onSearch={setSearchInputValue}
                                 placeholder="Search assets" grey/>
                    <h2>Select asset to withdraw</h2>
                    <div className={styles.listWrap}>
                        {
                            filteredCurrencies.map(({name, value, value2, src, abbr}, index) => (
                                <ListItem key={index} name={name} value={value} value2={value2}
                                          src={src} abbr={abbr} handleClick={() => handleClick(name, abbr)}/>
                            ))
                        }
                        {filteredCurrencies.length === 0 && <EmptyList/>}
                    </div>
                </div>
                <PopUp closePopUp={closeNetworkPopUp} isVisible={networkPopUp} selected={selectedNetwork}
                       onSelect={handleNetworkChange}/>
            </div>
        </div>
    )
}

export default Withdraw;