import { useState } from 'react';
import { Link } from 'react-router-dom';

const MOCK_STATUSES = [
    { name: 'New', color: '#2563eb', count: 12 },
    { name: 'In Review', color: '#d97706', count: 8 },
    { name: 'Approved', color: '#16a34a', count: 15 },
    { name: 'Denied', color: '#dc2626', count: 3 },
    { name: 'Complete', color: '#0891b2', count: 24 },
];

const MOCK_APPS = [
    { id: '1', title: 'Auto Loan - Smith', status: 'New', amount: '$25,000', date: '2 hours ago' },
    { id: '2', title: 'Home Equity - Johnson', status: 'In Review', amount: '$150,000', date: '5 hours ago' },
    { id: '3', title: 'Personal Loan - Williams', status: 'Approved', amount: '$10,000', date: '1 day ago' },
    { id: '4', title: 'Business Loan - Brown Corp', status: 'New', amount: '$500,000', date: '1 day ago' },
    { id: '5', title: 'Mortgage - Davis', status: 'In Review', amount: '$320,000', date: '2 days ago' },
    { id: '6', title: 'Student Loan - Miller', status: 'New', amount: '$45,000', date: '3 days ago' },
];

const statusColor = (s) => {
    const map = { 'New': 'primary', 'In Review': 'warning', 'Approved': 'success', 'Denied': 'danger', 'Complete': 'info' };
    return map[s] || 'neutral';
};

export default function Dashboard() {
    const [view, setView] = useState('swimlane');

    return (
        <div>
            <div className="page-header">
                <div>
                    <h1>Lending CRM</h1>
                    <p>Overview of your loan pipeline</p>
                </div>
                <div className="page-actions">
                    <div className="view-toggle">
                        <button
                            className={view === 'swimlane' ? 'active' : ''}
                            onClick={() => setView('swimlane')}
                        >
                            ▣ Board
                        </button>
                        <button
                            className={view === 'table' ? 'active' : ''}
                            onClick={() => setView('table')}
                        >
                            ☰ Table
                        </button>
                    </div>
                    <Link to="/los/applications" className="btn btn-outline btn-sm">View All</Link>
                </div>
            </div>

            {/* Stats */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-label">Total Applications</div>
                    <div className="stat-value">62</div>
                    <div className="stat-trend up">↑ 12% from last month</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Pending Review</div>
                    <div className="stat-value">8</div>
                    <div className="stat-trend down">↓ 3 from yesterday</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Approved</div>
                    <div className="stat-value">$2.4M</div>
                    <div className="stat-trend up">↑ 18% this quarter</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Active Customers</div>
                    <div className="stat-value">184</div>
                    <div className="stat-trend up">↑ 5 this week</div>
                </div>
            </div>

            {/* Board View */}
            {view === 'swimlane' ? (
                <div className="swimlane-container">
                    {MOCK_STATUSES.map((status) => (
                        <div className="swimlane-column" key={status.name}>
                            <div className="swimlane-header">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: status.color, display: 'inline-block', flexShrink: 0 }} />
                                    <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{status.name}</span>
                                </div>
                                <span className="badge badge-neutral">{status.count}</span>
                            </div>
                            <div className="swimlane-body">
                                {MOCK_APPS.filter(a => a.status === status.name).map(app => (
                                    <Link to={`/los/applications/${app.id}`} key={app.id} className="swimlane-card">
                                        <div className="card-title">{app.title}</div>
                                        <div className="card-meta">
                                            <span style={{ fontWeight: 600 }}>{app.amount}</span>
                                            <span style={{ margin: '0 4px' }}>·</span>
                                            <span>{app.date}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="card">
                    <div className="card-body no-padding">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Status</th>
                                    <th>Loan Amount</th>
                                    <th>Created</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {MOCK_APPS.map(app => (
                                    <tr key={app.id}>
                                        <td><Link to={`/los/applications/${app.id}`} style={{ fontWeight: 600 }}>{app.title}</Link></td>
                                        <td><span className={`badge badge-${statusColor(app.status)}`}><span className="badge-dot" />{app.status}</span></td>
                                        <td style={{ fontWeight: 600 }}>{app.amount}</td>
                                        <td style={{ color: 'var(--text-muted)' }}>{app.date}</td>
                                        <td>
                                            <Link to={`/los/applications/${app.id}`} className="btn btn-ghost btn-sm">View →</Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
