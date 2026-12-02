import React from "react";
import styles from "./EmptyList.module.scss";

const EmptyList = ({text = "Nothing found"}) => (
    <p className={styles.empty}>{text}</p>
);

export default EmptyList;
