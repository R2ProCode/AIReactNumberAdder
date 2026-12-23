import React from 'react';
import NumbersPanel from './components/NumbersPanel';
import SelectedNumbersPanel from './components/SelectedNumbersPanel';
import useNumbers from './hooks/useNumbers';
import './App.css';

function App() {
    const { numbers, addNumber, toggleSelected, toggleLock } = useNumbers();
    const selectedNumbers = numbers.filter(number => number.selected);

    return (
        <main className="container number-app py-4 py-md-5">
            <header className="app-hero mb-4">
                <div>
                    <div className="hero-kicker">Number workspace</div>
                    <h1>Number adder</h1>
                    <p>Generate random numbers, select your favorites, and lock them in place.</p>
                </div>
                <button type="button" className="btn add-button" onClick={addNumber} disabled={numbers.length >= 1000}>
                    <span aria-hidden="true">＋</span> Add number
                </button>
            </header>
            {numbers.length >= 1000 && <p className="text-secondary">All 1,000 numbers have been added.</p>}
            <div className={selectedNumbers.length > 0 ? 'number-panels has-selection' : 'number-panels'}>
                <NumbersPanel numbers={numbers} toggleSelected={toggleSelected} />
                {selectedNumbers.length > 0 && <SelectedNumbersPanel numbers={selectedNumbers} toggleLock={toggleLock} />}
            </div>
        </main>
    );
}

export default App;
