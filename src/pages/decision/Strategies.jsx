import { useState } from 'react';
import { Link } from 'react-router-dom';

const MOCK = [
    { _id: '1', name: 'credit_decision_v2', title: 'Credit Decision', version: 3, status: 'Active', modules: ['Requirements', 'Scorecard', 'Output'], updated: '2026-02-16' },
    { _id: '2', name: 'income_verification', title: 'Income Verification', version: 2, status: 'Active', modules: ['Requirements', 'Calculations', 'Output'], updated: '2026-02-14' },
    { _id: '3', name: 'risk_assessment_v1', title: 'Risk Assessment', version: 1, status: 'Draft', modules: ['Requirements', 'Rules', 'Scorecard'], updated: '2026-02-10' },
    { _id: '4', name: 'auto_pricing', title: 'Auto Pricing Model', version: 5, status: 'Active', modules: ['Requirements', 'Data Integration', 'Calculations', 'Output'], updated: '2026-02-08' },
];

export default function Strategies() {
    const [showModal, setShowModal] = useState(false);
    return (
        <div>
            <div className="page-header">
                <div><h1>Strategies</h1><p>Decision engine rule strategies</p></div>
                <button className="btn btn-success" onClick={() => setShowModal(true)}>+ Create Strategy</button>
            </div>

            <div className="tabs">
                <button className="tab active">Strategies <span className="tab-count">{MOCK.length}</span></button>
                <Link to="/decision/variables" className="tab">Variables</Link>
                <Link to="/decision/processing" className="tab">Processing</Link>
            </div>

            <div className="card">
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead><tr><th>Strategy Name</th><th>Version</th><th>Modules</th><th>Status</th><th>Last Updated</th><th></th></tr></thead>
                        <tbody>
                            {MOCK.map(s => (
                                <tr key={s._id}>
                                    <td>
                                        <Link to={`/decision/strategies/${s._id}`} style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                                            {s.title}
                                        </Link>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{s.name}</div>
                                    </td>
                                    <td><span className="badge badge-neutral">v{s.version}</span></td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                                            {s.modules.map(m => <span key={m} className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{m}</span>)}
                                        </div>
                                    </td>
                                    <td><span className={`badge ${s.status === 'Active' ? 'badge-success' : 'badge-neutral'}`}><span className="badge-dot" />{s.status}</span></td>
                                    <td style={{ color: 'var(--text-muted)' }}>{s.updated}</td>
                                    <td><Link to={`/decision/strategies/${s._id}`} className="btn btn-ghost btn-sm">View →</Link></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header"><h2>Create Strategy</h2><button className="modal-close" onClick={() => setShowModal(false)}>✕</button></div>
                        <div className="modal-body">
                            <div className="form-group"><label className="form-label">Strategy Title</label><input className="form-input" placeholder="e.g., Credit Decision" /></div>
                            <div className="form-group"><label className="form-label">Strategy Name (slug)</label><input className="form-input" placeholder="e.g., credit_decision_v1" /></div>
                            <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Describe the strategy..." /></div>
                        </div>
                        <div className="modal-footer"><button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-success">Create</button></div>
                    </div>
                </div>
            )}
        </div>
    );
}
