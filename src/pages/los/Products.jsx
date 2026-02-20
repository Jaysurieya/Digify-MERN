import { useState } from 'react';

const MOCK = [
    { _id: '1', name: 'Auto Loan', description: 'Vehicle purchase financing', rate_range: '3.5% - 8.5%', term: '12-84 months', max_amount: '$75,000', status: 'Active' },
    { _id: '2', name: 'Personal Loan', description: 'Unsecured personal financing', rate_range: '5.0% - 15.0%', term: '12-60 months', max_amount: '$50,000', status: 'Active' },
    { _id: '3', name: 'Mortgage', description: 'Home purchase financing', rate_range: '4.0% - 7.0%', term: '15-30 years', max_amount: '$1,000,000', status: 'Active' },
    { _id: '4', name: 'Business Loan', description: 'Small business financing', rate_range: '6.0% - 12.0%', term: '12-120 months', max_amount: '$500,000', status: 'Active' },
    { _id: '5', name: 'Home Equity', description: 'Home equity line of credit', rate_range: '3.0% - 6.0%', term: '5-20 years', max_amount: '$250,000', status: 'Draft' },
];

export default function Products() {
    const [showModal, setShowModal] = useState(false);
    return (
        <div>
            <div className="page-header">
                <div><h1>Products</h1><p>Loan products and configurations</p></div>
                <button className="btn btn-success" onClick={() => setShowModal(true)}>+ Create Product</button>
            </div>
            <div className="card">
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead><tr><th>Product</th><th>Description</th><th>Rate Range</th><th>Term</th><th>Max Amount</th><th>Status</th></tr></thead>
                        <tbody>
                            {MOCK.map(p => (
                                <tr key={p._id}>
                                    <td style={{ fontWeight: 600 }}>{p.name}</td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{p.description}</td>
                                    <td style={{ fontFamily: 'var(--font-mono)' }}>{p.rate_range}</td>
                                    <td>{p.term}</td>
                                    <td style={{ fontWeight: 600 }}>{p.max_amount}</td>
                                    <td><span className={`badge ${p.status === 'Active' ? 'badge-success' : 'badge-neutral'}`}>{p.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header"><h2>Create Product</h2><button className="modal-close" onClick={() => setShowModal(false)}>✕</button></div>
                        <div className="modal-body">
                            <div className="form-group"><label className="form-label">Product Name</label><input className="form-input" placeholder="e.g., Auto Loan" /></div>
                            <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Describe the product..." /></div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div className="form-group"><label className="form-label">Min Rate (%)</label><input className="form-input" type="number" step="0.1" /></div>
                                <div className="form-group"><label className="form-label">Max Rate (%)</label><input className="form-input" type="number" step="0.1" /></div>
                            </div>
                            <div className="form-group"><label className="form-label">Maximum Amount ($)</label><input className="form-input" type="number" /></div>
                        </div>
                        <div className="modal-footer"><button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-success">Create Product</button></div>
                    </div>
                </div>
            )}
        </div>
    );
}
