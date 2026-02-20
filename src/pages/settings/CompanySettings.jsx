import { useState } from 'react';

export default function CompanySettings() {
    const [form, setForm] = useState({
        name: 'Acme Lending',
        industry: 'Financial Services',
        website: 'https://acmelending.com',
        phone: '(555) 000-1234',
        address: '100 Finance Blvd, New York, NY 10001',
        timezone: 'America/New_York',
    });

    return (
        <div>
            <div className="page-header">
                <div><h1>Company Settings</h1><p>Manage organization details and configuration</p></div>
            </div>

            <div className="tabs">
                <button className="tab active">General</button>
                <button className="tab">API Keys</button>
                <button className="tab">Integrations</button>
                <button className="tab">Team Members</button>
                <button className="tab">Billing</button>
            </div>

            <div style={{ maxWidth: '680px' }}>
                <div className="card">
                    <div className="card-header"><h3>Organization Details</h3></div>
                    <div className="card-body">
                        <div className="form-group"><label className="form-label">Organization Name</label><input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                        <div className="form-group"><label className="form-label">Industry</label><input className="form-input" value={form.industry} onChange={e => setForm({ ...form, industry: e.target.value })} /></div>
                        <div className="form-group"><label className="form-label">Website</label><input className="form-input" value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} /></div>
                        <div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
                        <div className="form-group"><label className="form-label">Address</label><textarea className="form-textarea" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} style={{ minHeight: '60px' }} /></div>
                        <div className="form-group"><label className="form-label">Timezone</label>
                            <select className="form-select" value={form.timezone} onChange={e => setForm({ ...form, timezone: e.target.value })}>
                                <option value="America/New_York">Eastern (ET)</option>
                                <option value="America/Chicago">Central (CT)</option>
                                <option value="America/Denver">Mountain (MT)</option>
                                <option value="America/Los_Angeles">Pacific (PT)</option>
                            </select>
                        </div>
                        <button className="btn btn-primary">Save Changes</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
