export default function MLModels() {
    return (
        <div>
            <div className="page-header">
                <div><h1>ML Models</h1><p>Machine learning models, datasets, and predictions</p></div>
                <button className="btn btn-primary">+ Train New Model</button>
            </div>
            <div className="stats-grid">
                <div className="stat-card"><div className="stat-label">Active Models</div><div className="stat-value">6</div></div>
                <div className="stat-card"><div className="stat-label">Datasets</div><div className="stat-value">14</div></div>
                <div className="stat-card"><div className="stat-label">Predictions (30d)</div><div className="stat-value">2,847</div></div>
                <div className="stat-card"><div className="stat-label">Avg. Accuracy</div><div className="stat-value">94.2%</div></div>
            </div>
            <div className="card">
                <div className="card-header"><h3>Models</h3></div>
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead><tr><th>Model Name</th><th>Type</th><th>Accuracy</th><th>Training Data</th><th>Status</th><th>Last Trained</th></tr></thead>
                        <tbody>
                            {[
                                { name: 'Default Risk Predictor', type: 'Binary Classification', accuracy: '95.3%', rows: '10,000', status: 'Active', date: '2026-02-10' },
                                { name: 'Income Verifier', type: 'Regression', accuracy: '91.8%', rows: '5,200', status: 'Active', date: '2026-02-05' },
                                { name: 'Fraud Detection', type: 'Binary Classification', accuracy: '97.1%', rows: '25,000', status: 'Active', date: '2026-01-28' },
                            ].map((m, i) => (
                                <tr key={i}>
                                    <td style={{ fontWeight: 600 }}>{m.name}</td>
                                    <td><span className="badge badge-primary">{m.type}</span></td>
                                    <td style={{ fontWeight: 600, color: 'var(--success)' }}>{m.accuracy}</td>
                                    <td>{m.rows} rows</td>
                                    <td><span className="badge badge-success"><span className="badge-dot" />{m.status}</span></td>
                                    <td style={{ color: 'var(--text-muted)' }}>{m.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
