import styles from "./CurrencyPopUp.module.scss";
import React from "react";
import StarIcon from "./StarIcon";

// One trading pair: tap the row to select it, tap the star to add it to favourites
const ListItem = ({pair, price, favourite, selected, onSelect, onToggleFavourite}) => {
    return (
        <div className={`${styles['list-item']} ${selected ? styles['list-item--selected'] : ''}`}
             onClick={onSelect} role="button">
            <div>
                <div>
                    <button type="button" className={styles.star} aria-pressed={favourite}
                            aria-label={favourite ? `Remove ${pair} from favourites` : `Add ${pair} to favourites`}
                            onClick={(e) => { e.stopPropagation(); onToggleFavourite(); }}>
                        <StarIcon filled={favourite}/>
                    </button>
                    <span>{pair}</span>
                </div>
                <span>{price}</span>
            </div>
        </div>
    )
}

export default ListItem;
