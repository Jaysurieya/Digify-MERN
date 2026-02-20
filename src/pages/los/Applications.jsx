import { useState } from 'react';
import { Link } from 'react-router-dom';

const MOCK_APPLICATIONS = [
    { _id: '1', title: 'Auto Loan - Smith', status: 'New', loan_amount: 25000, team_members: ['JS', 'MK'], createdat: '2026-02-15', updatedat: '2026-02-16' },
    { _id: '2', title: 'Home Equity - Johnson', status: 'In Review', loan_amount: 150000, team_members: ['AR'], createdat: '2026-02-14', updatedat: '2026-02-16' },
    { _id: '3', title: 'Personal Loan - Williams', status: 'Approved', loan_amount: 10000, team_members: ['JS', 'KL'], createdat: '2026-02-13', updatedat: '2026-02-15' },
    { _id: '4', title: 'Business Loan - Brown Corp', status: 'New', loan_amount: 500000, team_members: ['MK', 'AR', 'JS'], createdat: '2026-02-12', updatedat: '2026-02-14' },
    { _id: '5', title: 'Mortgage Refi - Davis', status: 'In Review', loan_amount: 320000, team_members: ['KL'], createdat: '2026-02-11', updatedat: '2026-02-13' },
    { _id: '6', title: 'Student Loan - Miller', status: 'Pending', loan_amount: 45000, team_members: ['JS'], createdat: '2026-02-10', updatedat: '2026-02-12' },
    { _id: '7', title: 'Car Loan - Garcia', status: 'Approved', loan_amount: 35000, team_members: ['AR', 'MK'], createdat: '2026-02-09', updatedat: '2026-02-11' },
    { _id: '8', title: 'Home Purchase - Martinez', status: 'Complete', loan_amount: 280000, team_members: ['JS', 'KL', 'AR'], createdat: '2026-02-08', updatedat: '2026-02-10' },
];

const COLORS = ['#007aff', '#5856d6', '#34c759', '#ff9500', '#ff3b30', '#5ac8fa', '#af52de', '#ff2d55'];

const statusBadge = (s) => {
    const map = { 'New': 'primary', 'In Review': 'warning', 'Approved': 'success', 'Denied': 'danger', 'Complete': 'neutral', 'Pending': 'warning' };
    return map[s] || 'neutral';
};

export default function Applications() {
    const [search, setSearch] = useState('');
    const [showCreateModal, setShowCreateModal] = useState(false);

    const filtered = MOCK_APPLICATIONS.filter(a =>
        a.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <div className="page-header">
                <div>
                    <h1>Applications</h1>
                    <p>Manage loan applications</p>
                </div>
                <div className="page-actions">
                    <button className="btn btn-success" onClick={() => setShowCreateModal(true)}>
                        + Create Application
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="tabs">
                <Link to="/los" className="tab">Dashboard</Link>
                <Link to="/los/applications" className="tab active">Applications <span className="tab-count">{MOCK_APPLICATIONS.length}</span></Link>
                <Link to="/los/customers" className="tab">Customers</Link>
                <Link to="/los/intermediaries" className="tab">Intermediaries</Link>
                <Link to="/los/tasks" className="tab">Tasks</Link>
                <Link to="/los/communications" className="tab">Communications</Link>
            </div>

            {/* Table */}
            <div className="card">
                <div className="card-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <input
                            className="form-input"
                            placeholder="🔍 Search applications..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{ width: '320px', margin: 0 }}
                        />
                    </div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        {filtered.length} application{filtered.length !== 1 ? 's' : ''}
                    </span>
                </div>
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Status</th>
                                <th>Team Members</th>
                                <th>Loan Amount</th>
                                <th>Created</th>
                                <th>Updated</th>
                                <th style={{ width: '80px' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((app) => (
                                <tr key={app._id}>
                                    <td>
                                        <Link to={`/los/applications/${app._id}`} style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                                            {app.title}
                                        </Link>
                                    </td>
                                    <td>
                                        <span className={`badge badge-${statusBadge(app.status)}`}>
                                            <span className="badge-dot" />
                                            {app.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="avatar-group">
                                            {app.team_members.map((m, i) => (
                                                <div
                                                    key={i}
                                                    className="avatar"
                                                    style={{ background: COLORS[i % COLORS.length] }}
                                                    title={m}
                                                >
                                                    {m}
                                                </div>
                                            ))}
                                        </div>
                                    </td>
                                    <td style={{ fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                                        ${app.loan_amount.toLocaleString()}
                                    </td>
                                    <td style={{ color: 'var(--text-muted)' }}>{app.createdat}</td>
                                    <td style={{ color: 'var(--text-muted)' }}>{app.updatedat}</td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '4px' }}>
                                            <Link to={`/los/applications/${app._id}`} className="btn btn-ghost btn-sm btn-icon" title="Edit">✏️</Link>
                                            <button className="btn btn-ghost btn-sm btn-icon" title="Delete" style={{ color: 'var(--danger)' }}>🗑️</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="pagination">
                    <span>Showing 1–{filtered.length} of {filtered.length}</span>
                    <div className="pagination-btns">
                        <button disabled>← Previous</button>
                        <button className="active">1</button>
                        <button disabled>Next →</button>
                    </div>
                </div>
            </div>

            {/* Create Modal */}
            {showCreateModal && (
                <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Create Application</h2>
                            <button className="modal-close" onClick={() => setShowCreateModal(false)}>✕</button>
                        </div>
                        <div className="modal-body">
                            <div className="form-group">
                                <label className="form-label">Application Title</label>
                                <input className="form-input" placeholder="e.g., Auto Loan - John Smith" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Product</label>
                                <select className="form-select">
                                    <option>Select a product...</option>
                                    <option>Auto Loan</option>
                                    <option>Personal Loan</option>
                                    <option>Mortgage</option>
                                    <option>Business Loan</option>
                                    <option>Home Equity</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Loan Amount ($)</label>
                                <input className="form-input" type="number" placeholder="0.00" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Customer</label>
                                <select className="form-select">
                                    <option>Select a customer...</option>
                                    <option>John Smith</option>
                                    <option>Sarah Johnson</option>
                                    <option>Brown Corp</option>
                                </select>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-outline" onClick={() => setShowCreateModal(false)}>Cancel</button>
                            <button className="btn btn-success">Create Application</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
