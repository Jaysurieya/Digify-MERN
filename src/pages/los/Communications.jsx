import { useState } from 'react';

const MOCK = [
    { _id: '1', type: 'Email', subject: 'Loan application update', application: 'Auto Loan - Smith', from: 'Jane Smith', date: '2026-02-16', status: 'Sent' },
    { _id: '2', type: 'Phone', subject: 'Employment verification call', application: 'Home Equity - Johnson', from: 'Mike Kim', date: '2026-02-15', status: 'Completed' },
    { _id: '3', type: 'Email', subject: 'Document request', application: 'Business Loan - Brown Corp', from: 'Jane Smith', date: '2026-02-14', status: 'Sent' },
];

export default function Communications() {
    const [showModal, setShowModal] = useState(false);
    return (
        <div>
            <div className="page-header">
                <div><h1>Communications</h1><p>Log of all calls, emails, and messages</p></div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Log Communication</button>
            </div>
            <div className="card">
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead><tr><th>Type</th><th>Subject</th><th>Application</th><th>From</th><th>Date</th><th>Status</th></tr></thead>
                        <tbody>
                            {MOCK.map(c => (
                                <tr key={c._id}>
                                    <td><span className="badge badge-neutral">{c.type === 'Email' ? '✉️' : '📞'} {c.type}</span></td>
                                    <td style={{ fontWeight: 600 }}>{c.subject}</td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{c.application}</td>
                                    <td>{c.from}</td>
                                    <td style={{ color: 'var(--text-muted)' }}>{c.date}</td>
                                    <td><span className="badge badge-success">{c.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header"><h2>Log Communication</h2><button className="modal-close" onClick={() => setShowModal(false)}>✕</button></div>
                        <div className="modal-body">
                            <div className="form-group"><label className="form-label">Type</label><select className="form-select"><option>Email</option><option>Phone Call</option><option>Meeting</option><option>Text Message</option></select></div>
                            <div className="form-group"><label className="form-label">Subject</label><input className="form-input" placeholder="Communication subject" /></div>
                            <div className="form-group"><label className="form-label">Application</label><select className="form-select"><option>Select application...</option></select></div>
                            <div className="form-group"><label className="form-label">Notes</label><textarea className="form-textarea" placeholder="Details..." /></div>
                        </div>
                        <div className="modal-footer"><button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary">Save</button></div>
                    </div>
                </div>
            )}
        </div>
    );
}
