import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Processing() {
    const [strategy, setStrategy] = useState('');
    const [inputs, setInputs] = useState('{\n  "credit_score": 720,\n  "annual_income": 85000,\n  "loan_amount": 25000\n}');
    const [result, setResult] = useState(null);

    const handleRun = () => {
        setResult({
            passed: true,
            score: 85,
            decision: 'Approved',
            details: [
                { module: 'Requirements', status: 'Passed', message: 'All eligibility criteria met' },
                { module: 'Scorecard', status: 'Passed', message: 'Score: 85/100' },
                { module: 'Output', status: 'Approved', message: 'Application approved — low risk' },
            ],
        });
    };

    return (
        <div>
            <div className="page-header">
                <div><h1>Processing</h1><p>Run strategies against input data</p></div>
            </div>
            <div className="tabs">
                <Link to="/decision/strategies" className="tab">Strategies</Link>
                <Link to="/decision/variables" className="tab">Variables</Link>
                <button className="tab active">Processing</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                {/* Input Panel */}
                <div className="card">
                    <div className="card-header"><h3>Input</h3></div>
                    <div className="card-body">
                        <div className="form-group">
                            <label className="form-label">Strategy</label>
                            <select className="form-select" value={strategy} onChange={e => setStrategy(e.target.value)}>
                                <option value="">Select a strategy...</option>
                                <option value="1">Credit Decision v3</option>
                                <option value="2">Income Verification v2</option>
                                <option value="3">Risk Assessment v1</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Input Variables (JSON)</label>
                            <textarea
                                className="form-textarea"
                                value={inputs}
                                onChange={e => setInputs(e.target.value)}
                                style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', minHeight: '200px' }}
                            />
                        </div>
                        <button className="btn btn-primary" onClick={handleRun} style={{ width: '100%' }}>▶ Run Strategy</button>
                    </div>
                </div>

                {/* Output Panel */}
                <div className="card">
                    <div className="card-header"><h3>Result</h3></div>
                    <div className="card-body">
                        {result ? (
                            <>
                                <div style={{ textAlign: 'center', padding: 'var(--space-lg) 0', borderBottom: '1px solid var(--border-default)', marginBottom: 'var(--space-md)' }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '8px' }}>✅</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--success)' }}>{result.decision}</div>
                                    <div style={{ color: 'var(--text-muted)' }}>Score: {result.score}/100</div>
                                </div>
                                <h4 style={{ marginBottom: 'var(--space-sm)', fontWeight: 600 }}>Module Results</h4>
                                {result.details.map((d, i) => (
                                    <div key={i} style={{ padding: '12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{d.module}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{d.message}</div>
                                        </div>
                                        <span className="badge badge-success">{d.status}</span>
                                    </div>
                                ))}
                            </>
                        ) : (
                            <div className="empty-state">
                                <div className="empty-icon">▶️</div>
                                <h3>No Results Yet</h3>
                                <p>Select a strategy, enter input data, and click "Run Strategy"</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
