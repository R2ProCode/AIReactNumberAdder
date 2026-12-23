import React from 'react';

export default function NumbersPanel({ numbers, toggleSelected }) {
    return (
        <section className="card number-panel" aria-labelledby="numbers-heading">
            <div className="card-body">
                <div className="panel-heading">
                    <div>
                        <h2 id="numbers-heading">Numbers</h2>
                        <p>Available numbers to select</p>
                    </div>
                    <span className="count-badge">{numbers.length}</span>
                </div>
                <div className="table-responsive">
                    <table className="table align-middle mb-0">
                        <thead><tr><th scope="col">Number</th><th scope="col">Add / remove</th></tr></thead>
                        <tbody>
                            {numbers.length === 0 && <tr><td colSpan="2" className="empty-state">No numbers yet. Use Add number to get started.</td></tr>}
                            {numbers.map(number => (
                                <tr key={number.value}>
                                    <td className="number-value">{number.value}</td>
                                    <td>
                                        <button type="button"
                                            className={number.selected ? 'btn btn-outline-danger btn-sm' : 'btn btn-outline-primary btn-sm'}
                                            disabled={number.locked}
                                            onClick={() => toggleSelected(number.value)}>
                                            {number.locked ? 'Locked' : number.selected ? 'Remove from selected' : 'Add to selected'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}
