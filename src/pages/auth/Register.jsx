import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Register() {
    const [form, setForm] = useState({
        orgName: '', firstName: '', lastName: '', email: '', password: '', confirmPassword: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // TODO: Connect to backend
    };

    return (
        <div className="auth-card">
            <div className="auth-logo">D</div>
            <h1 className="auth-title">Create Account</h1>
            <p className="auth-subtitle">Set up your organization on CubeLoan360</p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Organization Name</label>
                    <input className="form-input" type="text" placeholder="Company name"
                        value={form.orgName} onChange={e => setForm({ ...form, orgName: e.target.value })} required />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="form-group">
                        <label className="form-label">First Name</label>
                        <input className="form-input" type="text" placeholder="First name"
                            value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Last Name</label>
                        <input className="form-input" type="text" placeholder="Last name"
                            value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} required />
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" placeholder="you@company.com"
                        value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input className="form-input" type="password" placeholder="Minimum 8 characters"
                        value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                </div>
                <div className="form-group">
                    <label className="form-label">Confirm Password</label>
                    <input className="form-input" type="password" placeholder="Re-enter password"
                        value={form.confirmPassword} onChange={e => setForm({ ...form, confirmPassword: e.target.value })} required />
                </div>
                <button className="btn btn-primary btn-lg" type="submit" style={{ width: '100%', marginBottom: '16px' }}>
                    Create Organization
                </button>
                <div style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    Already have an account? <Link to="/login">Sign In</Link>
                </div>
            </form>
        </div>
    );
}
