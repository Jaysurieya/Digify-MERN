import { useState } from 'react';
import { Link } from 'react-router-dom';

const MOCK = [
    { _id: '1', name: 'credit_score', title: 'Credit Score', type: 'Number', source: 'Input', description: 'Applicant credit score' },
    { _id: '2', name: 'annual_income', title: 'Annual Income', type: 'Number', source: 'Input', description: 'Yearly income in USD' },
    { _id: '3', name: 'dti_ratio', title: 'Debt-to-Income Ratio', type: 'Number', source: 'Calculated', description: 'Total debt / gross income' },
    { _id: '4', name: 'employment_status', title: 'Employment Status', type: 'String', source: 'Input', description: 'Current employment status' },
    { _id: '5', name: 'loan_amount', title: 'Loan Amount', type: 'Number', source: 'Input', description: 'Requested loan amount' },
    { _id: '6', name: 'risk_score', title: 'Risk Score', type: 'Number', source: 'Output', description: 'Calculated risk assessment' },
];

const typeBadge = (t) => ({ Number: 'primary', String: 'warning', Boolean: 'success', Date: 'neutral' }[t] || 'neutral');
const sourceBadge = (s) => ({ Input: 'neutral', Calculated: 'warning', Output: 'success' }[s] || 'neutral');

export default function Variables() {
    const [showModal, setShowModal] = useState(false);
    return (
        <div>
            <div className="page-header">
                <div><h1>Variables</h1><p>Input, output, and calculated variables for strategies</p></div>
                <button className="btn btn-success" onClick={() => setShowModal(true)}>+ Create Variable</button>
            </div>
            <div className="tabs">
                <Link to="/decision/strategies" className="tab">Strategies</Link>
                <button className="tab active">Variables <span className="tab-count">{MOCK.length}</span></button>
                <Link to="/decision/processing" className="tab">Processing</Link>
            </div>
            <div className="card">
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead><tr><th>Variable Name</th><th>Title</th><th>Type</th><th>Source</th><th>Description</th><th></th></tr></thead>
                        <tbody>
                            {MOCK.map(v => (
                                <tr key={v._id}>
                                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: '0.85rem' }}>{v.name}</td>
                                    <td>{v.title}</td>
                                    <td><span className={`badge badge-${typeBadge(v.type)}`}>{v.type}</span></td>
                                    <td><span className={`badge badge-${sourceBadge(v.source)}`}>{v.source}</span></td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{v.description}</td>
                                    <td><button className="btn btn-ghost btn-sm">Edit</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header"><h2>Create Variable</h2><button className="modal-close" onClick={() => setShowModal(false)}>✕</button></div>
                        <div className="modal-body">
                            <div className="form-group"><label className="form-label">Variable Name</label><input className="form-input" placeholder="e.g., credit_score" /></div>
                            <div className="form-group"><label className="form-label">Display Title</label><input className="form-input" placeholder="e.g., Credit Score" /></div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div className="form-group"><label className="form-label">Type</label><select className="form-select"><option>Number</option><option>String</option><option>Boolean</option><option>Date</option></select></div>
                                <div className="form-group"><label className="form-label">Source</label><select className="form-select"><option>Input</option><option>Calculated</option><option>Output</option></select></div>
                            </div>
                            <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Describe the variable..." /></div>
                        </div>
                        <div className="modal-footer"><button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-success">Create</button></div>
                    </div>
                </div>
            )}
        </div>
    );
}
