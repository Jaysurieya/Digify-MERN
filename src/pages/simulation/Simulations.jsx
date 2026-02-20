export default function Simulations() {
    return (
        <div>
            <div className="page-header">
                <div><h1>Simulations</h1><p>Batch test strategies with datasets</p></div>
                <button className="btn btn-primary">+ New Simulation</button>
            </div>
            <div className="card">
                <div className="card-header"><h3>Recent Simulations</h3></div>
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead><tr><th>Simulation</th><th>Strategy</th><th>Test Cases</th><th>Pass Rate</th><th>Status</th><th>Created</th></tr></thead>
                        <tbody>
                            {[
                                { name: 'Credit Decision Batch Test', strategy: 'Credit Decision v3', cases: 500, pass: '87%', status: 'Complete', date: '2026-02-14' },
                                { name: 'Income Verification Test', strategy: 'Income Verification v2', cases: 200, pass: '92%', status: 'Complete', date: '2026-02-10' },
                                { name: 'Risk Model Validation', strategy: 'Risk Assessment v1', cases: 1000, pass: '78%', status: 'Running', date: '2026-02-16' },
                            ].map((s, i) => (
                                <tr key={i}>
                                    <td style={{ fontWeight: 600 }}>{s.name}</td>
                                    <td>{s.strategy}</td>
                                    <td>{s.cases}</td>
                                    <td style={{ fontWeight: 600 }}>{s.pass}</td>
                                    <td><span className={`badge ${s.status === 'Complete' ? 'badge-success' : 'badge-warning'}`}><span className="badge-dot" />{s.status}</span></td>
                                    <td style={{ color: 'var(--text-muted)' }}>{s.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
