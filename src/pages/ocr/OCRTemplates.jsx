export default function OCRTemplates() {
    return (
        <div>
            <div className="page-header">
                <div><h1>OCR Templates</h1><p>Document text extraction templates</p></div>
                <button className="btn btn-primary">+ New Template</button>
            </div>
            <div className="card">
                <div className="card-header"><h3>Templates</h3></div>
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead><tr><th>Template Name</th><th>Document Type</th><th>Fields</th><th>Accuracy</th><th>Status</th></tr></thead>
                        <tbody>
                            {[
                                { name: 'Pay Stub Extractor', type: 'Pay Stub', fields: 8, accuracy: '96.5%', status: 'Active' },
                                { name: 'Bank Statement Extractor', type: 'Bank Statement', fields: 12, accuracy: '94.2%', status: 'Active' },
                                { name: 'Tax Return Parser', type: 'Tax Return', fields: 15, accuracy: '91.8%', status: 'Draft' },
                            ].map((t, i) => (
                                <tr key={i}>
                                    <td style={{ fontWeight: 600 }}>{t.name}</td>
                                    <td><span className="badge badge-neutral">{t.type}</span></td>
                                    <td>{t.fields} fields</td>
                                    <td style={{ fontWeight: 600, color: 'var(--success)' }}>{t.accuracy}</td>
                                    <td><span className={`badge ${t.status === 'Active' ? 'badge-success' : 'badge-neutral'}`}>{t.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
