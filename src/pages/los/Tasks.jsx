import { useState } from 'react';
import { Link } from 'react-router-dom';

const MOCK_TASKS = [
    { _id: '1', title: 'Review credit report for Smith application', application: 'Auto Loan - Smith', assignee: 'Jane Smith', priority: 'High', status: 'In Progress', due: '2026-02-20' },
    { _id: '2', title: 'Request employment verification', application: 'Home Equity - Johnson', assignee: 'Mike Kim', priority: 'Medium', status: 'Pending', due: '2026-02-18' },
    { _id: '3', title: 'Send closing documents', application: 'Personal Loan - Williams', assignee: 'Jane Smith', priority: 'Low', status: 'Completed', due: '2026-02-15' },
    { _id: '4', title: 'Verify business financials', application: 'Business Loan - Brown Corp', assignee: 'Amy Rivera', priority: 'High', status: 'Pending', due: '2026-02-22' },
];

const priorityBadge = (p) => ({ High: 'danger', Medium: 'warning', Low: 'neutral' }[p] || 'neutral');
const statusBadge = (s) => ({ 'In Progress': 'primary', 'Pending': 'warning', 'Completed': 'success' }[s] || 'neutral');

export default function Tasks() {
    const [showModal, setShowModal] = useState(false);

    return (
        <div>
            <div className="page-header">
                <div><h1>Tasks</h1><p>Track and manage work items</p></div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Create Task</button>
            </div>
            <div className="tabs">
                <Link to="/los" className="tab">Dashboard</Link>
                <Link to="/los/applications" className="tab">Applications</Link>
                <Link to="/los/customers" className="tab">Customers</Link>
                <Link to="/los/intermediaries" className="tab">Intermediaries</Link>
                <button className="tab active">Tasks <span className="tab-count">{MOCK_TASKS.length}</span></button>
                <Link to="/los/communications" className="tab">Communications</Link>
            </div>
            <div className="card">
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead><tr><th>Task</th><th>Application</th><th>Assignee</th><th>Priority</th><th>Status</th><th>Due Date</th></tr></thead>
                        <tbody>
                            {MOCK_TASKS.map(t => (
                                <tr key={t._id}>
                                    <td style={{ fontWeight: 600 }}>{t.title}</td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{t.application}</td>
                                    <td>{t.assignee}</td>
                                    <td><span className={`badge badge-${priorityBadge(t.priority)}`}>{t.priority}</span></td>
                                    <td><span className={`badge badge-${statusBadge(t.status)}`}><span className="badge-dot" />{t.status}</span></td>
                                    <td style={{ color: 'var(--text-muted)' }}>{t.due}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header"><h2>Create Task</h2><button className="modal-close" onClick={() => setShowModal(false)}>✕</button></div>
                        <div className="modal-body">
                            <div className="form-group"><label className="form-label">Task Title</label><input className="form-input" placeholder="What needs to be done?" /></div>
                            <div className="form-group"><label className="form-label">Application</label><select className="form-select"><option>Select application...</option></select></div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div className="form-group"><label className="form-label">Assignee</label><select className="form-select"><option>Select team member...</option></select></div>
                                <div className="form-group"><label className="form-label">Priority</label><select className="form-select"><option>High</option><option>Medium</option><option>Low</option></select></div>
                            </div>
                            <div className="form-group"><label className="form-label">Due Date</label><input className="form-input" type="date" /></div>
                            <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Describe the task..." /></div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                            <button className="btn btn-primary">Create Task</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
