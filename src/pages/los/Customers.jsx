import { useState } from 'react';
import { Link } from 'react-router-dom';

const MOCK_PEOPLE = [
    { _id: '1', name: 'John Smith', type: 'person', email: 'john@email.com', phone: '(555) 123-4567', applications: 3, createdat: '2026-01-15' },
    { _id: '2', name: 'Sarah Johnson', type: 'person', email: 'sarah@email.com', phone: '(555) 234-5678', applications: 1, createdat: '2026-01-20' },
    { _id: '3', name: 'Michael Davis', type: 'person', email: 'mdavis@email.com', phone: '(555) 345-6789', applications: 2, createdat: '2026-02-01' },
];

const MOCK_COMPANIES = [
    { _id: '4', name: 'Brown Corp', type: 'company', ein: '12-3456789', industry: 'Manufacturing', applications: 2, createdat: '2026-01-10' },
    { _id: '5', name: 'Tech Startup Inc', type: 'company', ein: '98-7654321', industry: 'Technology', applications: 1, createdat: '2026-02-05' },
];

export default function Customers() {
    const [tab, setTab] = useState('people');
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const data = tab === 'people' ? MOCK_PEOPLE : MOCK_COMPANIES;
    const filtered = data.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div>
            <div className="page-header">
                <div>
                    <h1>Customers</h1>
                    <p>Manage people and companies</p>
                </div>
                <div className="page-actions">
                    <button className="btn btn-success" onClick={() => setShowModal(true)}>
                        + New {tab === 'people' ? 'Person' : 'Company'}
                    </button>
                </div>
            </div>

            <div className="tabs">
                <Link to="/los" className="tab">Dashboard</Link>
                <Link to="/los/applications" className="tab">Applications</Link>
                <button className="tab active">Customers</button>
                <Link to="/los/intermediaries" className="tab">Intermediaries</Link>
                <Link to="/los/tasks" className="tab">Tasks</Link>
                <Link to="/los/communications" className="tab">Communications</Link>
            </div>

            {/* People / Company Toggle */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: 'var(--space-md)' }}>
                <button className={`btn btn-sm ${tab === 'people' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTab('people')}>
                    👤 People ({MOCK_PEOPLE.length})
                </button>
                <button className={`btn btn-sm ${tab === 'companies' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTab('companies')}>
                    🏢 Companies ({MOCK_COMPANIES.length})
                </button>
            </div>

            <div className="card">
                <div className="card-header">
                    <input className="form-input" placeholder={`🔍 Search ${tab}...`} value={search} onChange={e => setSearch(e.target.value)} style={{ width: '320px', margin: 0 }} />
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
                </div>
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                {tab === 'people' ? <><th>Email</th><th>Phone</th></> : <><th>EIN</th><th>Industry</th></>}
                                <th>Applications</th>
                                <th>Created</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(c => (
                                <tr key={c._id}>
                                    <td>
                                        <Link to={`/los/customers/${c.type}/${c._id}`} style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                                            {c.name}
                                        </Link>
                                    </td>
                                    {tab === 'people' ? (
                                        <><td style={{ color: 'var(--text-secondary)' }}>{c.email}</td><td style={{ color: 'var(--text-secondary)' }}>{c.phone}</td></>
                                    ) : (
                                        <><td style={{ fontFamily: 'var(--font-mono)' }}>{c.ein}</td><td>{c.industry}</td></>
                                    )}
                                    <td><span className="badge badge-neutral">{c.applications}</span></td>
                                    <td style={{ color: 'var(--text-muted)' }}>{c.createdat}</td>
                                    <td>
                                        <Link to={`/los/customers/${c.type}/${c._id}`} className="btn btn-ghost btn-sm">View →</Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Create {tab === 'people' ? 'Person' : 'Company'}</h2>
                            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
                        </div>
                        <div className="modal-body">
                            {tab === 'people' ? (
                                <>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                        <div className="form-group"><label className="form-label">First Name</label><input className="form-input" placeholder="First name" /></div>
                                        <div className="form-group"><label className="form-label">Last Name</label><input className="form-input" placeholder="Last name" /></div>
                                    </div>
                                    <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" placeholder="email@company.com" /></div>
                                    <div className="form-group"><label className="form-label">Phone</label><input className="form-input" placeholder="(555) 000-0000" /></div>
                                </>
                            ) : (
                                <>
                                    <div className="form-group"><label className="form-label">Company Name</label><input className="form-input" placeholder="Company name" /></div>
                                    <div className="form-group"><label className="form-label">EIN</label><input className="form-input" placeholder="XX-XXXXXXX" /></div>
                                    <div className="form-group"><label className="form-label">Industry</label><input className="form-input" placeholder="Industry" /></div>
                                    <div className="form-group"><label className="form-label">Primary Contact</label><select className="form-select"><option>Select a person...</option></select></div>
                                </>
                            )}
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                            <button className="btn btn-success">Create</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
