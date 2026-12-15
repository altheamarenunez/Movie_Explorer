
import React from 'react';
import { useForm, Link } from '@inertiajs/react';

export default function Register({ errors = {} }) {
    const { data, setData, post, processing } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/register');
    };

    return (
        <div className="auth-page">
            <style>{`
                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    background: #08080b;
                    font-family: Arial, sans-serif;
                    color: white;
                }

                .auth-page {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 25px 15px;
                    background:
                        radial-gradient(circle at top right, rgba(237,28,36,.16), transparent 40%),
                        #08080b;
                }

                .auth-card {
                    width: 100%;
                    max-width: 430px;
                    padding: 38px;
                    background: #141418;
                    border: 1px solid #29292f;
                    border-radius: 12px;
                }

                .auth-logo {
                    text-align: center;
                    font-size: 23px;
                    font-weight: bold;
                    margin-bottom: 25px;
                }

                .auth-logo span {
                    color: #ed1c24;
                }

                .auth-card h1 {
                    text-align: center;
                    font-size: 30px;
                    margin-bottom: 10px;
                }

                .auth-description {
                    text-align: center;
                    color: #999;
                    font-size: 14px;
                    margin-bottom: 25px;
                }

                .auth-field {
                    margin-bottom: 16px;
                }

                .auth-field label {
                    display: block;
                    margin-bottom: 8px;
                    font-size: 13px;
                    color: #ddd;
                }

                .auth-field input {
                    width: 100%;
                    padding: 13px;
                    background: #202026;
                    color: white;
                    border: 1px solid #35353d;
                    border-radius: 6px;
                    outline: none;
                }

                .auth-field input:focus {
                    border-color: #ed1c24;
                }

                .auth-error {
                    color: #ff666b;
                    font-size: 12px;
                    margin-top: 6px;
                }

                .auth-button {
                    width: 100%;
                    padding: 14px;
                    border: none;
                    border-radius: 6px;
                    background: #ed1c24;
                    color: white;
                    font-weight: bold;
                    cursor: pointer;
                    margin-top: 8px;
                }

                .auth-button:hover {
                    background: #c9151c;
                }

                .auth-button:disabled {
                    opacity: .6;
                    cursor: not-allowed;
                }

                .auth-footer {
                    text-align: center;
                    color: #999;
                    font-size: 13px;
                    margin-top: 25px;
                }

                .auth-footer a {
                    color: #ff555b;
                    text-decoration: none;
                    font-weight: bold;
                }

                .auth-home {
                    display: block;
                    text-align: center;
                    margin-top: 20px;
                    color: #aaa;
                    text-decoration: none;
                    font-size: 13px;
                }

                @media (max-width: 480px) {
                    .auth-card {
                        padding: 28px 22px;
                    }
                }
            `}</style>

            <div className="auth-card">
                <div className="auth-logo">
                    MOVIE<span>EXPLORER</span>
                </div>

                <h1>Create Account</h1>

                <p className="auth-description">
                    Join Movie Explorer and start discovering movies.
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="auth-field">
                        <label htmlFor="name">Full Name</label>
                        <input
                            id="name"
                            type="text"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            placeholder="Enter your full name"
                            required
                        />
                        {errors.name && <p className="auth-error">{errors.name}</p>}
                    </div>

                    <div className="auth-field">
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                        {errors.email && <p className="auth-error">{errors.email}</p>}
                    </div>

                    <div className="auth-field">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            placeholder="Create a password"
                            required
                        />
                        {errors.password && <p className="auth-error">{errors.password}</p>}
                    </div>

                    <div className="auth-field">
                        <label htmlFor="password_confirmation">
                            Confirm Password
                        </label>
                        <input
                            id="password_confirmation"
                            type="password"
                            value={data.password_confirmation}
                            onChange={e => setData('password_confirmation', e.target.value)}
                            placeholder="Confirm your password"
                            required
                        />
                    </div>

                    <button
                        className="auth-button"
                        type="submit"
                        disabled={processing}
                    >
                        {processing ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link href="/login">Sign In</Link>
                </p>

                <Link className="auth-home" href="/">
                    Back to Home
                </Link>
            </div>
        </div>
    );
}
