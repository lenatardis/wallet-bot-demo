import {useEffect, useState} from "react";

// useState that is kept in localStorage between visits.
// isValid rejects stale or broken saved values (then `initial` is used).
export default function useStoredState(key, initial, isValid = () => true) {
    const [value, setValue] = useState(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(key));
            return saved !== null && isValid(saved) ? saved : initial;
        } catch {
            return initial;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            /* storage unavailable (private mode): just don't persist */
        }
    }, [key, value]);

    return [value, setValue];
}
