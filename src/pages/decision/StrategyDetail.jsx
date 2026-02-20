import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';

const MOCK_MODULES = [
    { name: 'Requirements', type: 'Rules', rules: 5, description: 'Eligibility rules for application' },
    { name: 'Scorecard', type: 'Scorecard', rules: 12, description: 'Credit scoring model' },
    { name: 'Output', type: 'Output', rules: 3, description: 'Decision output and reasons' },
];

export default function StrategyDetail() {
    const { id } = useParams();
    const [selectedModule, setSelectedModule] = useState(0);

    return (
        <div>
            <Link to="/decision/strategies" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>← Back to Strategies</Link>
            <div className="page-header" style={{ marginTop: 'var(--space-md)' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <h1>Credit Decision</h1>
                        <span className="badge badge-success"><span className="badge-dot" />Active</span>
                        <span className="badge badge-neutral">v3</span>
                    </div>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>credit_decision_v2 · Strategy #{id}</p>
                </div>
                <div className="page-actions">
                    <button className="btn btn-outline btn-sm">Changelog</button>
                    <button className="btn btn-outline btn-sm">Export</button>
                    <button className="btn btn-primary btn-sm">+ Add Module</button>
                </div>
            </div>

            {/* Module Flow */}
            <div className="card" style={{ marginBottom: 'var(--space-md)' }}>
                <div className="card-header"><h3>Process Flow</h3></div>
                <div className="card-body">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflowX: 'auto', padding: '8px 0' }}>
                        {MOCK_MODULES.map((m, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <button
                                    onClick={() => setSelectedModule(i)}
                                    style={{
                                        padding: '16px 24px',
                                        background: selectedModule === i ? 'var(--primary-light)' : 'var(--bg-tertiary)',
                                        border: `2px solid ${selectedModule === i ? 'var(--primary)' : 'var(--border-default)'}`,
                                        borderRadius: 'var(--radius-lg)',
                                        cursor: 'pointer',
                                        minWidth: '160px',
                                        textAlign: 'center',
                                        transition: 'all 0.2s',
                                        color: 'var(--text-primary)',
                                    }}
                                >
                                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{m.name}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>{m.type} · {m.rules} rules</div>
                                </button>
                                {i < MOCK_MODULES.length - 1 && <span style={{ color: 'var(--text-muted)', fontSize: '1.5rem' }}>→</span>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Selected Module Detail */}
            <div className="card">
                <div className="card-header">
                    <h3>{MOCK_MODULES[selectedModule].name} — {MOCK_MODULES[selectedModule].type}</h3>
                    <div className="page-actions">
                        <button className="btn btn-outline btn-sm">📤 Upload CSV</button>
                        <button className="btn btn-primary btn-sm">+ Add Rule</button>
                    </div>
                </div>
                <div className="card-body">
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>{MOCK_MODULES[selectedModule].description}</p>
                    <table className="data-table">
                        <thead><tr><th>#</th><th>Condition</th><th>Variable</th><th>Operator</th><th>Value</th><th>Output</th></tr></thead>
                        <tbody>
                            {Array.from({ length: MOCK_MODULES[selectedModule].rules }, (_, i) => (
                                <tr key={i}>
                                    <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                                    <td style={{ fontWeight: 500 }}>Rule {i + 1}</td>
                                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>credit_score</td>
                                    <td><span className="badge badge-neutral">≥</span></td>
                                    <td style={{ fontFamily: 'var(--font-mono)' }}>{650 + i * 20}</td>
                                    <td><span className="badge badge-success">Pass</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
