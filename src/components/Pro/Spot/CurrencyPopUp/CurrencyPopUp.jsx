import styles from "./CurrencyPopUp.module.scss";
import React, {useState} from "react";
import Header from "../../../Common/Header/Header";
import SearchInput from "../../../Common/Search/Search";
import RadioButton from "../../../Common/RadioButton/RadioButton";
import EmptyList from "../../../Common/EmptyList/EmptyList";
import CheckBox from "./Checkbox/Checkbox";
import ListItem from "./ListItem";
import {COINS, PAIRS, rate, formatPrice} from "../../../../data/market";
import useStoredState from "../../../../hooks/useStoredState";

// Chips filter by coin; FIAT shows pairs quoted in a fiat currency
const FILTERS = ['All', 'BTC', 'ETH', 'USDT', 'LTC', 'BNB', 'TRX', 'FIAT'];

const pairKey = ([base, quote]) => `${base}/${quote}`;

// Trading pair picker for Spot
const CurrencyPopUp = ({closePopUp, isVisible, selectedPair, onSelectPair}) => {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    const [favouritesOnly, setFavouritesOnly] = useState(false);
    const [favourites, setFavourites] = useStoredState('spot-favourites', ['BTC/USDT', 'ETH/USDT'], Array.isArray);

    const toggleFavourite = (key) => {
        setFavourites(list => list.includes(key) ? list.filter(k => k !== key) : [...list, key]);
    };

    const query = search.trim().toLowerCase();
    const pairs = PAIRS.filter(([base, quote]) => {
        const key = `${base}/${quote}`;
        const text = `${key} ${COINS[base].name} ${COINS[quote].name}`.toLowerCase();
        if (query && !text.includes(query)) return false;
        if (favouritesOnly && !favourites.includes(key)) return false;
        if (filter === 'FIAT') return !!COINS[quote].fiat;
        if (filter !== 'All') return base === filter || quote === filter;
        return true;
    });

    const select = (pair) => {
        onSelectPair(pair);
        closePopUp();
    };

    return (
        <div className={`${styles['currency-popup']} ${isVisible ? styles['popup-show'] : ''}`}>
            <div className="resize">
                <Header back text="Choose pair" menu close={closePopUp}/>
                <div className="wrap">
                    <SearchInput name="currencypopup_search" value={search} onSearch={setSearch}
                                 placeholder="Search pairs" grey/>
                    <div className={`${styles['currency-popup__button-row']}`}>
                        <CheckBox name="currencypopup_checkbox" value={favouritesOnly}
                                  setChecked={() => setFavouritesOnly(on => !on)}/>
                        {
                            FILTERS.map(code => (
                                <RadioButton key={code} name="currencyPopupCurrency" value={code}
                                             selected={filter} onSelect={setFilter}/>
                            ))
                        }
                    </div>
                    <div className={`${styles['currency-popup__list-wrap']}`}>
                        {
                            pairs.map(pair => {
                                const key = pairKey(pair);
                                return (
                                    <ListItem key={key} pair={key}
                                              price={`${formatPrice(rate(pair[0], pair[1]))} ${pair[1]}`}
                                              favourite={favourites.includes(key)}
                                              selected={key === pairKey(selectedPair)}
                                              onSelect={() => select(pair)}
                                              onToggleFavourite={() => toggleFavourite(key)}/>
                                );
                            })
                        }
                        {pairs.length === 0 && (
                            <EmptyList text={favouritesOnly && favourites.length === 0
                                ? "No favourites yet: tap a star to add one"
                                : "Nothing found"}/>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CurrencyPopUp;
