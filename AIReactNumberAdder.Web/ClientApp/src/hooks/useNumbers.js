import { useState } from 'react';

export default function useNumbers() {
    const [numbers, setNumbers] = useState([]);

    function addNumber() {
        const random = Math.random();
        setNumbers(current => {
            const used = new Set(current.map(number => number.value));
            const available = Array.from({ length: 1000 }, (_, index) => index + 1)
                .filter(value => !used.has(value));
            if (available.length === 0) return current;
            const value = available[Math.floor(random * available.length)];
            return [...current, { value, selected: false, locked: false }];
        });
    }

    function toggleSelected(value) {
        setNumbers(current => current.map(number =>
            number.value === value && !number.locked
                ? { ...number, selected: !number.selected }
                : number
        ));
    }

    function toggleLock(value) {
        setNumbers(current => current.map(number =>
            number.value === value && number.selected
                ? { ...number, locked: !number.locked }
                : number
        ));
    }

    return { numbers, addNumber, toggleSelected, toggleLock };
}
