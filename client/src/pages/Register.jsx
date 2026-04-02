import React, { useState } from 'react';
import { useAuth } from '../App';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, UserPlus, Loader2 } from 'lucide-react';

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            const success = await register(formData.name, formData.email, formData.password);
            if (success) {
                navigate('/dashboard');
            } else {
                setError('Registration failed. Please try again.');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="register-page fade-in">
            <div className="auth-card glass-card">
                <div className="auth-header">
                    <h2>Join LeadTasks</h2>
                    <p>Start managing your personal tasks today.</p>
                </div>
                {error && <div className="error-alert">{error}</div>}
                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="input-group">
                        <label>Full Name</label>
                        <div className="input-with-icon">
                            <UserIcon size={18} className="icon" />
                            <input
                                type="text"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <div className="input-group">
                        <label>Email address</label>
                        <div className="input-with-icon">
                            <Mail size={18} className="icon" />
                            <input
                                type="email"
                                placeholder="name@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <div className="input-with-icon">
                            <Lock size={18} className="icon" />
                            <input
                                type="password"
                                placeholder="Minimum 6 characters"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                minLength={6}
                                required
                            />
                        </div>
                    </div>
                    <button type="submit" className="btn-auth btn-primary" disabled={isLoading}>
                        {isLoading ? (
                            <Loader2 size={18} className="animate-spin" />
                        ) : (
                            <><UserPlus size={18} />Create Account</>
                        )}
                    </button>
                    <div className="auth-footer">
                        Already have an account? <Link to="/login">Log in</Link>
                    </div>
                </form>
            </div>
            <style>{`
                .register-page {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 70vh;
                }
                .auth-card { width: 100%; max-width: 420px; padding: 40px; }
                .auth-header { margin-bottom: 24px; text-align: center; }
                .auth-header h2 { font-size: 2rem; color: var(--text-primary); margin-bottom: 8px; }
                .auth-header p { color: var(--text-secondary); font-size: 0.95rem; }
                .auth-form { display: flex; flex-direction: column; gap: 20px; }
                .input-group { display: flex; flex-direction: column; gap: 8px; }
                .input-group label { font-size: 0.85rem; font-weight: 500; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.05em; }
                .input-with-icon { position: relative; }
                .input-with-icon .icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--text-secondary); }
                .input-with-icon input {
                    width: 100%;
                    padding: 14px 14px 14px 44px;
                    border-radius: 12px;
                    background: rgba(15, 23, 42, 0.5);
                    border: 1px solid var(--border-color);
                    color: var(--text-primary);
                    outline: none;
                    transition: var(--transition);
                }
                .input-with-icon input:focus { border-color: var(--primary-color); background: rgba(15, 23, 42, 0.8); }
                .btn-auth {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 12px;
                    padding: 14px;
                    border-radius: 12px;
                    background: var(--primary-color);
                    color: white;
                    font-weight: 600;
                    margin-top: 8px;
                    transition: var(--transition);
                }
                .btn-auth:hover:not(:disabled) { background: var(--primary-hover); transform: translateY(-2px); }
                .btn-auth:disabled { opacity: 0.7; cursor: not-allowed; }
                .animate-spin { animation: spin 1s linear infinite; }
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                .error-alert {
                    padding: 12px 16px;
                    background: rgba(239, 68, 68, 0.1);
                    border: 1px solid var(--accent-high);
                    color: var(--accent-high);
                    border-radius: 10px;
                    margin-bottom: 24px;
                    font-size: 0.9rem;
                    text-align: center;
                }
                .auth-footer { text-align: center; font-size: 0.9rem; color: var(--text-secondary); }
                .auth-footer a { color: var(--primary-color); font-weight: 600; }
                .auth-footer a:hover { text-decoration: underline; }
            `}</style>
        </div>
    );
};

export default Register;
