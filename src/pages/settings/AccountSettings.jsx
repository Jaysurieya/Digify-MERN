import { useState } from 'react';

export default function AccountSettings() {
    const [form, setForm] = useState({
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@acmelending.com',
        role: 'Owner',
    });

    return (
        <div>
            <div className="page-header">
                <div><h1>Account Settings</h1><p>Manage your profile and preferences</p></div>
            </div>

            <div className="tabs">
                <button className="tab active">Profile</button>
                <button className="tab">Security</button>
                <button className="tab">Notifications</button>
            </div>

            <div style={{ maxWidth: '680px' }}>
                <div className="card" style={{ marginBottom: 'var(--space-md)' }}>
                    <div className="card-header"><h3>Profile</h3></div>
                    <div className="card-body">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: 'var(--space-lg)', padding: 'var(--space-md)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                            <div className="header-avatar" style={{ width: '64px', height: '64px', fontSize: '1.5rem' }}>AU</div>
                            <div>
                                <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{form.firstName} {form.lastName}</div>
                                <div style={{ color: 'var(--text-muted)' }}>{form.email}</div>
                                <span className="badge badge-primary" style={{ marginTop: '4px' }}>{form.role}</span>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group"><label className="form-label">First Name</label><input className="form-input" value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} /></div>
                            <div className="form-group"><label className="form-label">Last Name</label><input className="form-input" value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} /></div>
                        </div>
                        <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                        <button className="btn btn-primary">Update Profile</button>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header"><h3>Change Password</h3></div>
                    <div className="card-body">
                        <div className="form-group"><label className="form-label">Current Password</label><input className="form-input" type="password" placeholder="Enter current password" /></div>
                        <div className="form-group"><label className="form-label">New Password</label><input className="form-input" type="password" placeholder="Minimum 8 characters" /></div>
                        <div className="form-group"><label className="form-label">Confirm New Password</label><input className="form-input" type="password" placeholder="Re-enter new password" /></div>
                        <button className="btn btn-outline">Change Password</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
