import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const MOCK_APP = {
    _id: '1',
    title: 'Auto Loan - Smith',
    status: 'In Review',
    loan_amount: 25000,
    product: 'Auto Loan',
    createdat: '2026-02-15T10:30:00Z',
    updatedat: '2026-02-16T14:22:00Z',
    estimated_close_date: '2026-03-15',
    customer: { name: 'John Smith', type: 'Person', email: 'john@email.com', phone: '(555) 123-4567' },
    team_members: [
        { initials: 'JS', name: 'Jane Smith', color: '#007aff' },
        { initials: 'MK', name: 'Mike Kim', color: '#5856d6' },
    ],
    labels: ['Priority', 'First-Time Buyer'],
    key_information: {
        'Credit Score': '720',
        'Monthly Income': '$8,500',
        'Debt-to-Income': '28%',
        'Employment': 'Full-time (3 years)',
        'Down Payment': '$5,000',
        'Interest Rate': '4.5%',
        'Term': '60 months',
    },
    notes: [
        { id: 1, text: 'Customer submitted all required documents.', author: 'Jane Smith', date: '2026-02-16' },
        { id: 2, text: 'Credit check completed — score is 720.', author: 'Mike Kim', date: '2026-02-15' },
    ],
    cases: [
        { id: 1, name: 'Credit Decision v2.1', result: 'Approved', score: 85, date: '2026-02-15' },
    ],
};

const TABS = ['Overview', 'Documents', 'Tasks', 'Communications', 'Cases', 'Notes'];

export default function ApplicationDetail() {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('Overview');
    const app = MOCK_APP;

    return (
        <div>
            {/* Back + Title */}
            <div style={{ marginBottom: 'var(--space-md)' }}>
                <Link to="/los/applications" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>← Back to Applications</Link>
            </div>

            <div className="page-header">
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <h1>{app.title}</h1>
                        <span className="badge badge-warning"><span className="badge-dot" />{app.status}</span>
                    </div>
                    <p>Product: {app.product} · Loan ID: #{id}</p>
                </div>
                <div className="page-actions">
                    <button className="btn btn-outline btn-sm">Run Automation</button>
                    <button className="btn btn-outline btn-sm">Generate Doc</button>
                    <button className="btn btn-primary btn-sm">Edit Application</button>
                </div>
            </div>

            {/* Tabs */}
            <div className="tabs">
                {TABS.map(tab => (
                    <button key={tab} className={`tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                        {tab}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="detail-layout">
                <div>
                    {activeTab === 'Overview' && (
                        <>
                            {/* Key Information */}
                            <div className="card" style={{ marginBottom: 'var(--space-md)' }}>
                                <div className="card-header">
                                    <h3>Key Information</h3>
                                    <button className="btn btn-ghost btn-sm">Edit</button>
                                </div>
                                <div className="card-body">
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0' }}>
                                        {Object.entries(app.key_information).map(([key, val]) => (
                                            <div className="detail-info-item" key={key} style={{ padding: '10px 0' }}>
                                                <span className="info-label">{key}</span>
                                                <span className="info-value">{val}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Underwriting Cases */}
                            <div className="card" style={{ marginBottom: 'var(--space-md)' }}>
                                <div className="card-header">
                                    <h3>Decision Cases</h3>
                                </div>
                                <div className="card-body no-padding">
                                    <table className="data-table">
                                        <thead><tr><th>Strategy</th><th>Result</th><th>Score</th><th>Date</th></tr></thead>
                                        <tbody>
                                            {app.cases.map(c => (
                                                <tr key={c.id}>
                                                    <td style={{ fontWeight: 600 }}>{c.name}</td>
                                                    <td><span className="badge badge-success"><span className="badge-dot" />{c.result}</span></td>
                                                    <td>{c.score}/100</td>
                                                    <td style={{ color: 'var(--text-muted)' }}>{c.date}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Notes */}
                            <div className="card">
                                <div className="card-header">
                                    <h3>Notes</h3>
                                    <button className="btn btn-ghost btn-sm">+ Add Note</button>
                                </div>
                                <div className="card-body">
                                    {app.notes.map(note => (
                                        <div key={note.id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border-muted)' }}>
                                            <p style={{ marginBottom: '6px' }}>{note.text}</p>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{note.author} · {note.date}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'Documents' && (
                        <div className="card">
                            <div className="card-header">
                                <h3>Documents</h3>
                                <div className="page-actions">
                                    <button className="btn btn-outline btn-sm">+ New Folder</button>
                                    <button className="btn btn-primary btn-sm">📤 Upload Document</button>
                                </div>
                            </div>
                            <div className="card-body">
                                <div className="empty-state">
                                    <div className="empty-icon">📁</div>
                                    <h3>No Documents Yet</h3>
                                    <p>Upload documents or generate them from templates</p>
                                    <button className="btn btn-primary btn-sm">Upload First Document</button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Tasks' && (
                        <div className="card">
                            <div className="card-header"><h3>Tasks</h3><button className="btn btn-primary btn-sm">+ Create Task</button></div>
                            <div className="card-body">
                                <div className="empty-state">
                                    <div className="empty-icon">✅</div>
                                    <h3>No Tasks</h3>
                                    <p>Create tasks to track application progress</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Communications' && (
                        <div className="card">
                            <div className="card-header"><h3>Communications</h3><button className="btn btn-primary btn-sm">+ New Communication</button></div>
                            <div className="card-body">
                                <div className="empty-state">
                                    <div className="empty-icon">💬</div>
                                    <h3>No Communications</h3>
                                    <p>Log calls, emails, and messages related to this application</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Cases' && (
                        <div className="card">
                            <div className="card-header"><h3>Underwriting Cases</h3></div>
                            <div className="card-body no-padding">
                                <table className="data-table">
                                    <thead><tr><th>Strategy</th><th>Result</th><th>Score</th><th>Date</th></tr></thead>
                                    <tbody>
                                        {app.cases.map(c => (
                                            <tr key={c.id}><td>{c.name}</td><td><span className="badge badge-success">{c.result}</span></td><td>{c.score}</td><td>{c.date}</td></tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Notes' && (
                        <div className="card">
                            <div className="card-header"><h3>Notes</h3><button className="btn btn-primary btn-sm">+ Add Note</button></div>
                            <div className="card-body">
                                {app.notes.map(n => (
                                    <div key={n.id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border-muted)' }}>
                                        <p>{n.text}</p>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{n.author} · {n.date}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Sidebar */}
                <div className="detail-sidebar">
                    <div className="card">
                        <div className="card-header"><h3>Details</h3></div>
                        <div className="card-body">
                            <div className="detail-info-item">
                                <span className="info-label">Loan Amount</span>
                                <span className="info-value" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>${app.loan_amount.toLocaleString()}</span>
                            </div>
                            <div className="detail-info-item">
                                <span className="info-label">Product</span>
                                <span className="info-value">{app.product}</span>
                            </div>
                            <div className="detail-info-item">
                                <span className="info-label">Status</span>
                                <span className="info-value"><span className="badge badge-warning badge-sm">{app.status}</span></span>
                            </div>
                            <div className="detail-info-item">
                                <span className="info-label">Est. Close</span>
                                <span className="info-value">{app.estimated_close_date}</span>
                            </div>
                            <div className="detail-info-item">
                                <span className="info-label">Created</span>
                                <span className="info-value">{new Date(app.createdat).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-header"><h3>Customer</h3></div>
                        <div className="card-body">
                            <div className="detail-info-item">
                                <span className="info-label">Name</span>
                                <span className="info-value">{app.customer.name}</span>
                            </div>
                            <div className="detail-info-item">
                                <span className="info-label">Type</span>
                                <span className="info-value">{app.customer.type}</span>
                            </div>
                            <div className="detail-info-item">
                                <span className="info-label">Email</span>
                                <span className="info-value">{app.customer.email}</span>
                            </div>
                            <div className="detail-info-item">
                                <span className="info-label">Phone</span>
                                <span className="info-value">{app.customer.phone}</span>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-header"><h3>Team Members</h3></div>
                        <div className="card-body">
                            {app.team_members.map((m, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0' }}>
                                    <div className="avatar" style={{ background: m.color, marginLeft: 0, width: '32px', height: '32px', fontSize: '0.75rem' }}>{m.initials}</div>
                                    <span style={{ fontWeight: 500 }}>{m.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-header"><h3>Labels</h3></div>
                        <div className="card-body">
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                {app.labels.map(l => (
                                    <span key={l} className="badge badge-primary">{l}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
