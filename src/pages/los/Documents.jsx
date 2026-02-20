export default function Documents() {
    return (
        <div>
            <div className="page-header">
                <div><h1>Documents</h1><p>All uploaded files and generated documents</p></div>
                <button className="btn btn-primary">📤 Upload Document</button>
            </div>
            <div className="stats-grid">
                <div className="stat-card"><div className="stat-label">Total Documents</div><div className="stat-value">47</div></div>
                <div className="stat-card"><div className="stat-label">Pending Review</div><div className="stat-value">5</div></div>
                <div className="stat-card"><div className="stat-label">Templates</div><div className="stat-value">12</div></div>
            </div>
            <div className="card">
                <div className="card-header"><h3>Recent Documents</h3></div>
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead><tr><th>Name</th><th>Application</th><th>Type</th><th>Size</th><th>Uploaded</th><th></th></tr></thead>
                        <tbody>
                            {[
                                { name: 'Pay_Stub_Jan_2026.pdf', app: 'Auto Loan - Smith', type: 'PDF', size: '245 KB', date: '2026-02-16' },
                                { name: 'Tax_Return_2025.pdf', app: 'Auto Loan - Smith', type: 'PDF', size: '1.2 MB', date: '2026-02-15' },
                                { name: 'Bank_Statement.pdf', app: 'Home Equity - Johnson', type: 'PDF', size: '890 KB', date: '2026-02-14' },
                                { name: 'Business_License.png', app: 'Business Loan - Brown Corp', type: 'Image', size: '3.4 MB', date: '2026-02-12' },
                            ].map((d, i) => (
                                <tr key={i}>
                                    <td style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>📄 {d.name}</td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{d.app}</td>
                                    <td><span className="badge badge-neutral">{d.type}</span></td>
                                    <td style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>{d.size}</td>
                                    <td style={{ color: 'var(--text-muted)' }}>{d.date}</td>
                                    <td><button className="btn btn-ghost btn-sm">⬇️ Download</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
