import React, {useEffect} from 'react';
import styles from "./CSV.module.scss";
import Header from "../Common/Header/Header"
import {useState} from "react";
import RadioButton from "../Common/RadioButton/RadioButton";
import RadioButtonRow from "../Common/RadioButtonRow/RadioButtonRow";
import IconBitcoin from "../../assets/images/bitcoin.svg";
import SearchInput from "../Common/Search/Search";
import {DateField} from '@mui/x-date-pickers/DateField';
import dayjs from 'dayjs';
import {DemoContainer} from '@mui/x-date-pickers/internals/demo';
import {LocalizationProvider} from '@mui/x-date-pickers/LocalizationProvider';
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs';
import Button from "../Common/Button";
import EmptyList from "../Common/EmptyList/EmptyList";
import {showDemoNotice} from "../Common/DemoNotice/DemoNotice";

const CSV = () => {
    const [selectedOption1, setSelectedOption1] = useState('Orders');
    const [selectedOption2, setSelectedOption2] = useState('Last 7d');
    const [selectedOption3, setSelectedOption3] = useState('');
    const [selectedOption4, setSelectedOption4] = useState('BTC/USDT');
    const [searchInputValue, setSearchInputValue] = useState('');

    const [value, setValue] = useState(dayjs().subtract(7, 'day'));
    const [value2, setValue2] = useState(dayjs());

    const radioButtonInfo = {
        option_1: [
            {name: "option_1", value: "Orders"},
            {name: "option_1", value: "Transactions"},
        ],
        option_2: [
            {name: "option_2", value: "24h"},
            {name: "option_2", value: "Last 7d"},
            {name: "option_2", value: "Last 30d"},
        ],
        option_3: [
            {name: "option_3", value: "Crypto"},
            {name: "option_3", value: "Fiat"}
        ],
        option_4: [
            {name: "option_4", value: "BTC/USDT"},
            {name: "option_4", value: "BTC/ETH"},
            {name: "option_4", value: "BTC/LTC"},
            {name: "option_4", value: "BTC/BNB"},
            {name: "option_4", value: "BTC/SOL"},
            {name: "option_4", value: "BTC/XLM"},
        ]
    };

    // All demo pairs are crypto, so "Fiat" shows the empty state.
    const query = searchInputValue.trim().toLowerCase();
    const filteredPairs = radioButtonInfo.option_4.filter(({value}) =>
        selectedOption3 !== 'Fiat' && (!query || value.toLowerCase().includes(query)));

    useEffect(() => {
        const calculateStartDate = () => {
            switch (selectedOption2) {
                case '24h':
                    return dayjs().subtract(1, 'day');
                case 'Last 7d':
                    return dayjs().subtract(7, 'day');
                case 'Last 30d':
                    return dayjs().subtract(30, 'day');
                default:
                    return dayjs();
            }
        };
        setValue(calculateStartDate());
        setValue2(dayjs());
    }, [selectedOption2]);

    return (
        <div>
            <Header back text="History CSV"/>
            <div className={`${styles['csv-wrap']} wrap`}>
                <h2>Type</h2>
                <div className={styles.row}>
                    {
                        radioButtonInfo.option_1.map(({name, value}) => (
                            <RadioButton key={value} name={name} value={value} selected={selectedOption1}
                                         onSelect={setSelectedOption1}/>
                        ))
                    }
                </div>
                <h2>Period</h2>
                <div className={`${styles.row} ${styles.row2}`}>
                    {
                        radioButtonInfo.option_2.map(({name, value}) => (
                            <RadioButton key={value} name={name} value={value} selected={selectedOption2}
                                         onSelect={setSelectedOption2}/>
                        ))
                    }
                </div>
                <div className="datefield-row">
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={['DateField', 'DateField']}>
                            <DateField
                                label="Controlled field"
                                value={value}
                                onChange={(newValue) => setValue(newValue)}
                                format="YYYY/MM/DD"
                            />
                        </DemoContainer>
                    </LocalizationProvider>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={['DateField', 'DateField']}>
                            <DateField
                                label="Controlled field"
                                value={value2}
                                onChange={(newValue) => setValue2(newValue)}
                                format="YYYY/MM/DD"
                            />
                        </DemoContainer>
                    </LocalizationProvider>
                </div>
                <h2>Currency pair</h2>
                <div className={`${styles.row} ${styles.row3}`}>
                    <SearchInput name="historyCSV_search" value={searchInputValue} onSearch={setSearchInputValue}/>
                    {
                        radioButtonInfo.option_3.map(({name, value}) => (
                            <RadioButton key={value} name={name} value={value} selected={selectedOption3}
                                         onSelect={setSelectedOption3}/>
                        ))
                    }
                </div>
                {
                    filteredPairs.map(({name, value}) => (
                        <RadioButtonRow key={value} name={name} value={value} selected={selectedOption4}
                                        onSelect={setSelectedOption4} src={IconBitcoin}/>
                    ))
                }
                {filteredPairs.length === 0 && <EmptyList/>}
                <Button text="Get CSV" className={`${styles['csv-btn']}`} handleClick={() => showDemoNotice()}/>
            </div>
        </div>
    )
}

export default CSV;