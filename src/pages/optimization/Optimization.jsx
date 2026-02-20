export default function Optimization() {
    return (
        <div>
            <div className="page-header">
                <div><h1>Optimization</h1><p>Optimize strategy thresholds and parameters</p></div>
                <button className="btn btn-primary">+ New Optimization</button>
            </div>
            <div className="card">
                <div className="card-header"><h3>Optimization Runs</h3></div>
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead><tr><th>Name</th><th>Strategy</th><th>Objective</th><th>Improvement</th><th>Status</th><th>Date</th></tr></thead>
                        <tbody>
                            {[
                                { name: 'Maximize Approval Rate', strategy: 'Credit Decision v3', objective: 'Approval Rate', improvement: '+5.2%', status: 'Complete', date: '2026-02-12' },
                                { name: 'Minimize Default Rate', strategy: 'Risk Assessment v1', objective: 'Default Rate', improvement: '-2.1%', status: 'Complete', date: '2026-02-08' },
                            ].map((o, i) => (
                                <tr key={i}>
                                    <td style={{ fontWeight: 600 }}>{o.name}</td>
                                    <td>{o.strategy}</td>
                                    <td>{o.objective}</td>
                                    <td style={{ fontWeight: 600, color: 'var(--success)' }}>{o.improvement}</td>
                                    <td><span className="badge badge-success"><span className="badge-dot" />{o.status}</span></td>
                                    <td style={{ color: 'var(--text-muted)' }}>{o.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
