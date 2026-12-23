import React from 'react';

export default function SelectedNumbersPanel({ numbers, toggleLock }) {
    return (
        <section className="card number-panel selected-panel" aria-labelledby="selected-heading">
            <div className="card-body">
                <div className="panel-heading">
                    <div>
                        <h2 id="selected-heading">Selected numbers</h2>
                        <p>Lock a number to keep it selected</p>
                    </div>
                    <span className="count-badge">{numbers.length}</span>
                </div>
                {numbers.length === 0 ? (
                    <p className="text-secondary mb-0">No numbers selected yet.</p>
                ) : (
                    <div className="table-responsive">
                        <table className="table align-middle mb-0">
                            <thead><tr><th scope="col">Number</th><th scope="col">Lock</th></tr></thead>
                            <tbody>
                                {numbers.map(number => (
                                    <tr key={number.value}>
                                        <td className="number-value">{number.value}</td>
                                        <td>
                                            <button type="button"
                                                className={number.locked ? 'btn btn-warning btn-sm' : 'btn btn-outline-secondary btn-sm'}
                                                aria-pressed={number.locked}
                                                onClick={() => toggleLock(number.value)}>
                                                {number.locked ? 'Unlock' : 'Lock'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </section>
    );
}
