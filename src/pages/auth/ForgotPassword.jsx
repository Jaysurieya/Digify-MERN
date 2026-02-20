import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
    };

    return (
        <div className="auth-card">
            <div className="auth-logo">D</div>
            <h1 className="auth-title">Reset Password</h1>
            <p className="auth-subtitle">We'll send you a reset link</p>

            {sent ? (
                <div className="empty-state" style={{ padding: '24px 0' }}>
                    <div className="empty-icon">✉️</div>
                    <h3>Check Your Email</h3>
                    <p>If an account exists for {email}, we've sent password reset instructions.</p>
                    <Link to="/login" className="btn btn-outline">Back to Sign In</Link>
                </div>
            ) : (
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input className="form-input" type="email" placeholder="you@company.com"
                            value={email} onChange={e => setEmail(e.target.value)} required />
                    </div>
                    <button className="btn btn-primary btn-lg" type="submit" style={{ width: '100%', marginBottom: '16px' }}>
                        Send Reset Link
                    </button>
                    <div style={{ textAlign: 'center', fontSize: '0.875rem' }}>
                        <Link to="/login">← Back to Sign In</Link>
                    </div>
                </form>
            )}
        </div>
    );
}
