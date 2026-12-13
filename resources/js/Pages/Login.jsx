
import React from 'react';

export default function Login({ errors = {}, old = {} }) {
    const csrfToken =
        document.querySelector('meta[name="csrf-token"]')?.content || '';

    console.log('Login errors:', JSON.stringify(errors, null, 2));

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
                    margin-bottom: 30px;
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
                    margin-bottom: 30px;
                }

                .auth-field {
                    margin-bottom: 18px;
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

                .auth-remember {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    color: #aaa;
                    font-size: 13px;
                    margin: 18px 0;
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
                }

                .auth-button:hover {
                    background: #c9151c;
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

                <h1>Welcome Back</h1>

                <p className="auth-description">
                    Sign in to continue your movie adventure.
                </p>

                <form action="/login" method="POST">
                    <input type="hidden" name="_token" value={csrfToken} />

                    <div className="auth-field">
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            defaultValue={old.email || ''}
                            required
                        />
                        {errors.email && (
                            <p className="auth-error">{errors.email}</p>
                        )}
                    </div>

                    <div className="auth-field">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            required
                        />
                        {errors.password && (
                            <p className="auth-error">{errors.password}</p>
                        )}
                    </div>

                    <label className="auth-remember">
                        <input type="checkbox" name="remember" value="1" />
                        Remember me
                    </label>

                    <button className="auth-button" type="submit">
                        Sign In
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <a href="/register">Register</a>
                </p>

                <a className="auth-home" href="/">
                    Back to Home
                </a>
            </div>
        </div>
    );
}
