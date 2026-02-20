export default function Templates() {
    return (
        <div>
            <div className="page-header">
                <div><h1>Templates</h1><p>Document templates for loan packages</p></div>
                <button className="btn btn-primary">📤 Upload Template</button>
            </div>
            <div className="card">
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead><tr><th>Template Name</th><th>Type</th><th>Fields</th><th>Last Updated</th><th></th></tr></thead>
                        <tbody>
                            {[
                                { name: 'Loan Agreement', type: 'PDF', fields: 12, updated: '2026-02-10' },
                                { name: 'Promissory Note', type: 'DOCX', fields: 8, updated: '2026-02-08' },
                                { name: 'Disclosure Form', type: 'PDF', fields: 15, updated: '2026-01-28' },
                                { name: 'Income Verification', type: 'PDF', fields: 6, updated: '2026-01-20' },
                            ].map((t, i) => (
                                <tr key={i}>
                                    <td style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>📄 {t.name}</td>
                                    <td><span className="badge badge-neutral">{t.type}</span></td>
                                    <td>{t.fields} fields</td>
                                    <td style={{ color: 'var(--text-muted)' }}>{t.updated}</td>
                                    <td><div style={{ display: 'flex', gap: '4px' }}><button className="btn btn-ghost btn-sm">Edit</button><button className="btn btn-ghost btn-sm">⬇️</button></div></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
