import { Link } from 'react-router-dom';

const MOCK = [
    { _id: '1', name: 'Capital Finance Group', type: 'Broker', applications: 5, people: 3, created: '2026-01-10' },
    { _id: '2', name: 'Lending Partners LLC', type: 'Correspondent', applications: 2, people: 1, created: '2026-02-01' },
];

export default function Intermediaries() {
    return (
        <div>
            <div className="page-header">
                <div><h1>Intermediaries</h1><p>Manage brokers, correspondents, and referral partners</p></div>
                <button className="btn btn-success">+ Add Intermediary</button>
            </div>
            <div className="tabs">
                <Link to="/los" className="tab">Dashboard</Link>
                <Link to="/los/applications" className="tab">Applications</Link>
                <Link to="/los/customers" className="tab">Customers</Link>
                <button className="tab active">Intermediaries</button>
                <Link to="/los/tasks" className="tab">Tasks</Link>
                <Link to="/los/communications" className="tab">Communications</Link>
            </div>
            <div className="card">
                <div className="card-body no-padding">
                    <table className="data-table">
                        <thead><tr><th>Name</th><th>Type</th><th>Applications</th><th>People</th><th>Created</th><th></th></tr></thead>
                        <tbody>
                            {MOCK.map(i => (
                                <tr key={i._id}>
                                    <td style={{ fontWeight: 600 }}>{i.name}</td>
                                    <td><span className="badge badge-neutral">{i.type}</span></td>
                                    <td>{i.applications}</td>
                                    <td>{i.people}</td>
                                    <td style={{ color: 'var(--text-muted)' }}>{i.created}</td>
                                    <td><button className="btn btn-ghost btn-sm">View →</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
