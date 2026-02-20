import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '', orgName: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // TODO: Connect to backend API
        setTimeout(() => {
            window.location.href = '/los';
        }, 800);
    };

    return (
        <div className="auth-card">
            <div className="auth-logo">D</div>
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-subtitle">Sign in to your CubeLoan360 account</p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Organization Name</label>
                    <input
                        className="form-input"
                        type="text"
                        placeholder="Enter organization name"
                        value={form.orgName}
                        onChange={(e) => setForm({ ...form, orgName: e.target.value })}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                        className="form-input"
                        type="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input
                        className="form-input"
                        type="password"
                        placeholder="Enter your password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required
                    />
                </div>

                <button
                    className="btn btn-primary btn-lg"
                    type="submit"
                    disabled={loading}
                    style={{ width: '100%', marginBottom: '16px' }}
                >
                    {loading ? <span className="loading-spinner" /> : 'Sign In'}
                </button>

                <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <Link to="/forgot-password" style={{ fontSize: '0.875rem' }}>
                        Forgot your password?
                    </Link>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        Don't have an account?{' '}
                        <Link to="/register">Create Organization</Link>
                    </span>
                </div>
            </form>
        </div>
    );
}
