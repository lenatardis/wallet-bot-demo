import Header from "../../Common/Header/Header";
import styles from "./SelectedCurrency.module.scss";
import {getSelectedCurrencyInfo, getNetworks} from "../../../store/selectors";
import {useSelector, useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import CurrencyBlock from "../Common/CurrencyBlock/CurrencyBlock";
import IconArrowUp from "../../../assets/images/arr_up.svg";
import IconArrowDown from "../../../assets/images/arr_down.svg";
import IconRefresh from "../../../assets/images/refresh.svg";
import LinkButton from "../Common/Link/Link";
import RadioButton from "../../Common/RadioButton/RadioButton";
import Item from "../Common/Item/Item.jsx";
import React, {useEffect, useState} from "react";
import NetworkPopUp from "../NetworkPopup/Popup";
import {deleteWallet, setNetwork, setCurrencyToDeposit, setCurrencyToDepositNetwork, setWalletToDepositInfo} from "../../../store/user-slice";
import SettingsPopUp from "../SettingPopup/Popup";
import IconAdd from '../../../assets/images/add.svg';
import CreateWalletPopUp from "../CreateWalletPopup/Popup";

const SelectedCurrencyWallet = () => {

    const [selectedOption1, setSelectedOption1] = useState('All');
    const [initialItems, setInitialItems] = useState([]);
    const [items, setItems] = useState([]);
    const [deposit, setDeposit] = useState(true);
    const [networkPopUp, setNetworkPopUp] = useState(false);
    const [settingsPopUp, setSettingsPopUp] = useState(false);
    const [selectedItem, setSelectedItem] = useState({name: '', address: ''});
    const [selectedNetwork, setSelectedNetwork] = useState('');
    const [shouldNavigate, setShouldNavigate] = useState(false);
    const [createWalletPopUp, setCreateWalletPopUp] = useState(false);
    const [activeDeleteButtonId, setActiveDeleteButtonId] = useState(null);

    let selectedCurrencyInfo = useSelector(getSelectedCurrencyInfo);

    let {name, commercial, warrants, balance, src, networks} = selectedCurrencyInfo;

    let networkInfo = useSelector(getNetworks);

    let dispatch = useDispatch();
    let navigate = useNavigate();

    const linkInfo = [
        {name: "Deposit", src: "/wallet/deposit", img: IconArrowUp},
        {name: "Withdraw", src: "/wallet/withdraw", img: IconArrowDown},
        {name: "Exchange", src: "/pro/exchange", img: IconRefresh},
    ]

    useEffect(() => {
        let initialItems;
        if (selectedCurrencyInfo && networks) {
            initialItems = networks.flatMap(network =>
                networkInfo[network].map(wallet => ({
                    ...wallet,
                    network
                }))
            );
            setInitialItems(initialItems);
            setItems(initialItems);
        }
    }, [networkInfo]);

    useEffect(() => {
        if (selectedCurrencyInfo) {
            if (selectedOption1 === 'All') {
                setItems(initialItems);
            } else {
                setItems(initialItems.filter(el => el.network === selectedOption1));
                hideDeleteButton();
            }
        }
    }, [selectedOption1, initialItems]);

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

    useEffect(() => {
        let timer;
        if (shouldNavigate) {
            timer = setTimeout(() => {
                navigate('/wallet/managerdeposit');
                setShouldNavigate(false);
            }, 1000);
        }

        return () => clearTimeout(timer);
    }, [shouldNavigate]);

    useEffect(() => {
        if (settingsPopUp || createWalletPopUp) {
            document.body.classList.add('noscroll');
        } else {
            document.body.classList.remove('noscroll');
        }

        return () => {
            document.body.classList.remove('noscroll');
        };
    }, [settingsPopUp, createWalletPopUp]);

    const closeNetworkPopUp = () => {
        setNetworkPopUp(false);
    }

    const openNetworkPopUp = () => {
        setNetworkPopUp(true);
    }

    const handleNetworkChange = (network) => {
        setSelectedNetwork(network);
        dispatch(setNetwork(network));
        setShouldNavigate(true);
    }

    const openSettingsPopUp = (item) => {
        let {name, address} = item;
        setSelectedItem({name, address});
        setSettingsPopUp(true);
    }

    const closeSettingsPopUp = () => {
        setSettingsPopUp(false);
        setSelectedItem({name: '', address: ''});
    }

    const openCreateWalletPopUp = () => {
        setCreateWalletPopUp(true);
    }

    const closeCreateWalletPopUp = () => {
        setCreateWalletPopUp(false);
    }

    const showDeleteButton = (address) => {
        setActiveDeleteButtonId(address);
    };

    const hideDeleteButton = () => {
        setActiveDeleteButtonId(null);
    };

    const handleItemClick = (address) => {
        hideDeleteButton();
    }

    // "Deposit" on an address card: show the QR for that address
    const depositTo = ({address, name: walletName, network}) => {
        dispatch(setCurrencyToDeposit(selectedCurrencyInfo.name));
        dispatch(setCurrencyToDepositNetwork(network));
        dispatch(setWalletToDepositInfo({address, name: walletName}));
        navigate('/wallet/deposit/qr');
    };

    const handleDeleteClick = (event, address, network) => {
        event.stopPropagation();
        dispatch(deleteWallet({address, network}));
        hideDeleteButton();
    };

    return (
        <div className={styles.mainWrap}>
            <Header back text="Wallet" menu/>
            <div className="wrap">
                <div className={styles.currencyContainer}>
                    <CurrencyBlock name={name} commercial={commercial} warrants={warrants} balance={balance} src={src}
                                   handleClick={openNetworkPopUp} selected deposit/>
                </div>
                <div className={styles.row}>
                    {
                        linkInfo.map(({name, src, img}, index) => (
                            <LinkButton key={index} title={name} src={src} img={img}/>
                        ))
                    }
                </div>
                {networks.length > 1 && <div className={styles.row}>
                    {
                        networks.map((el, index) => (
                            <RadioButton key={index} name="selected_currency_wallet" value={el}
                                         onSelect={setSelectedOption1} selected={selectedOption1} inner left/>
                        ))
                    }
                </div>}
                {items.length ? <div
                        className={`${styles.listWrap} ${networks.length > 1 ? styles['with-radio'] : styles['without-radio']} ${deposit ? styles['with-sb'] : styles['without-sb']}`}>
                        {
                            items.map(({name, address, network}, index) => (
                                <div className={styles.itemParent} key={index}>
                                    {activeDeleteButtonId === address &&
                                        <div className={styles.deleteBtn} onClick={(e) => handleDeleteClick(e, address, network)}>
                                            <span>Delete</span>
                                        </div>
                                    }
                                    <Item name={name} address={address} network={network} key={index}
                                          openPopUp={() => openSettingsPopUp({address, name})}
                                          closePopUp={closeSettingsPopUp}
                                          showDeleteButton={() => showDeleteButton(address)}
                                          hideDeleteButton={hideDeleteButton}
                                          isDeleteButtonVisible={activeDeleteButtonId === address}
                                          handleItemClick={() => handleItemClick(address)}
                                          onDeposit={() => depositTo({address, name, network})}
                                    />
                                </div>
                            ))
                        }
                    </div> :
                    <a className={styles.emptyWrap} onClick={openCreateWalletPopUp}>
                        <span>
                            <img src={IconAdd} alt=""/>
                            <span>Add a wallet</span>
                        </span>
                    </a>
                }
                <SettingsPopUp isVisible={settingsPopUp} closePopUp={closeSettingsPopUp} name={selectedItem.name}
                               address={selectedItem.address}/>
                <NetworkPopUp closePopUp={closeNetworkPopUp} isVisible={networkPopUp} selected={selectedNetwork}
                              onSelect={handleNetworkChange}/>
                <CreateWalletPopUp isVisible={createWalletPopUp} closePopUp={closeCreateWalletPopUp}/>
            </div>
        </div>
    )
}

export default SelectedCurrencyWallet;