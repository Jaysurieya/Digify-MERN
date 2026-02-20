import { useParams, Link } from 'react-router-dom';

export default function CustomerDetail() {
    const { type, id } = useParams();

    const customer = type === 'company'
        ? { name: 'Brown Corp', type: 'company', ein: '12-3456789', industry: 'Manufacturing', address: '123 Business Ave', created: '2026-01-10', people: ['John Smith', 'Sarah Lee'], applications: 2 }
        : { name: 'John Smith', type: 'person', email: 'john@email.com', phone: '(555) 123-4567', dob: '1985-03-15', address: '456 Oak Street', created: '2026-01-15', applications: 3 };

    return (
        <div>
            <Link to="/los/customers" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>← Back to Customers</Link>
            <div className="page-header" style={{ marginTop: 'var(--space-md)' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <h1>{customer.name}</h1>
                        <span className="badge badge-neutral">{type === 'company' ? '🏢 Company' : '👤 Person'}</span>
                    </div>
                    <p>Customer since {customer.created}</p>
                </div>
                <div className="page-actions">
                    <button className="btn btn-outline btn-sm">Edit</button>
                    <button className="btn btn-danger btn-sm">Delete</button>
                </div>
            </div>

            <div className="detail-layout">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                    <div className="card">
                        <div className="card-header"><h3>Key Information</h3></div>
                        <div className="card-body">
                            {type === 'company' ? (
                                <>
                                    <div className="detail-info-item"><span className="info-label">EIN</span><span className="info-value">{customer.ein}</span></div>
                                    <div className="detail-info-item"><span className="info-label">Industry</span><span className="info-value">{customer.industry}</span></div>
                                    <div className="detail-info-item"><span className="info-label">Address</span><span className="info-value">{customer.address}</span></div>
                                </>
                            ) : (
                                <>
                                    <div className="detail-info-item"><span className="info-label">Email</span><span className="info-value">{customer.email}</span></div>
                                    <div className="detail-info-item"><span className="info-label">Phone</span><span className="info-value">{customer.phone}</span></div>
                                    <div className="detail-info-item"><span className="info-label">Date of Birth</span><span className="info-value">{customer.dob}</span></div>
                                    <div className="detail-info-item"><span className="info-label">Address</span><span className="info-value">{customer.address}</span></div>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-header"><h3>Applications ({customer.applications})</h3></div>
                        <div className="card-body">
                            <div className="empty-state"><div className="empty-icon">📋</div><h3>View linked applications</h3><p>Applications associated with this customer will appear here</p></div>
                        </div>
                    </div>
                </div>

                <div className="detail-sidebar">
                    {type === 'company' && (
                        <div className="card">
                            <div className="card-header"><h3>People</h3></div>
                            <div className="card-body">
                                {customer.people.map((p, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0' }}>
                                        <div className="avatar" style={{ background: ['#007aff', '#5856d6'][i], marginLeft: 0, width: 32, height: 32, fontSize: '0.75rem' }}>
                                            {p.split(' ').map(w => w[0]).join('')}
                                        </div>
                                        <span style={{ fontWeight: 500 }}>{p}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    <div className="card">
                        <div className="card-header"><h3>Documents</h3></div>
                        <div className="card-body"><p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No documents uploaded</p></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
