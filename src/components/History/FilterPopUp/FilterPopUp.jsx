import styles from "../PopUp.module.scss";
import React from "react";
import dayjs from 'dayjs';
import {LocalizationProvider} from "@mui/x-date-pickers/LocalizationProvider";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import {DemoContainer} from "@mui/x-date-pickers/internals/demo";
import {DateField} from "@mui/x-date-pickers/DateField";
import ClosePopUp from "../../Common/ClosePopUp/ClosePopUp";
import RadioButton from "../../Common/RadioButton/RadioButton";
import RadioButtonRow from "../../Common/RadioButtonRow/RadioButtonRow";
import Button from "../../Common/Button";
import {showDemoNotice} from "../../Common/DemoNotice/DemoNotice";

const PERIODS = {'24h': 1, 'Last 7d': 7, 'Last 30d': 30};

// Starting filter: everything from the last 30 days
export const initialFilter = () => ({
    type: 'All', period: 'Last 30d', from: dayjs().subtract(30, 'day'), to: dayjs(), group: 'All', item: '',
});

// Is an ISO time inside the filter's range? A period button means exactly the last
// 24h / 7d / 30d; dates typed into the fields mean whole days.
export const inRange = (filter, iso) => {
    const t = dayjs(iso);
    const from = filter.period ? filter.from : filter.from.startOf('day');
    return !t.isBefore(from) && !t.isAfter(filter.to.endOf('day'));
};

// Shared filter popup for History. Filters apply as you choose; Done closes it.
// typeOptions: e.g. ['All', 'Limit', 'Market']; items: [{value, src}] (pairs or coins)
const FilterPopUp = ({isVisible, closePopUp, filter, setFilter, typeOptions, itemsTitle, items}) => {
    const update = (changes) => setFilter({...filter, ...changes});

    const selectPeriod = (period) => update({period, from: dayjs().subtract(PERIODS[period], 'day'), to: dayjs()});

    return (
        <div className={`${styles.popup} ${isVisible ? styles['popup-show'] : ''}`}>
            <div className="resize">
                <div className="wrap">
                    <ClosePopUp close={closePopUp}/>
                    <h2>Type</h2>
                    <div className={styles.row}>
                        {typeOptions.map(value => (
                            <RadioButton key={value} name="filter_type" value={value} selected={filter.type}
                                         onSelect={type => update({type})}/>
                        ))}
                    </div>
                    <h2>Period</h2>
                    <div className={styles.row}>
                        {Object.keys(PERIODS).map(value => (
                            <RadioButton key={value} name="filter_period" value={value} selected={filter.period}
                                         onSelect={selectPeriod}/>
                        ))}
                    </div>
                    <div className={`datefield-row ${styles.row}`}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={['DateField', 'DateField']}>
                                <DateField label="From" value={filter.from} format="YYYY/MM/DD"
                                           onChange={value => value && value.isValid() && update({from: value, period: ''})}/>
                            </DemoContainer>
                        </LocalizationProvider>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={['DateField', 'DateField']}>
                                <DateField label="To" value={filter.to} format="YYYY/MM/DD"
                                           onChange={value => value && value.isValid() && update({to: value, period: ''})}/>
                            </DemoContainer>
                        </LocalizationProvider>
                    </div>
                    <h2>{itemsTitle}</h2>
                    <div className={styles.row}>
                        {['All', 'Crypto', 'Fiat'].map(value => (
                            <RadioButton key={value} name="filter_group" value={value} selected={filter.group}
                                         onSelect={group => update({group, item: ''})}/>
                        ))}
                    </div>
                    {items.map(({value, src}) => (
                        <RadioButtonRow key={value} name="filter_item" value={value} selected={filter.item}
                                        onSelect={item => update({item, group: ''})} src={src}/>
                    ))}
                    <div className={styles.btnRow}>
                        <Button text="Done" handleClick={closePopUp} className={styles.btn}/>
                        <Button text="Get CSV" handleClick={() => showDemoNotice()} className={styles.darkBtn}/>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FilterPopUp;
