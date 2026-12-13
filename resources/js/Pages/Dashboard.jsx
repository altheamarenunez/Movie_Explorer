
import React from 'react';
import Navbar from './Navbar';

export default function Dashboard({ user }) {
    const csrfToken = document
        .querySelector('meta[name="csrf-token"]')
        ?.getAttribute('content');

    return (
        <>
            <style>{`
                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    background: #08080b;
                    color: #fff;
                    font-family: Arial, sans-serif;
                }

                .dashboard-page {
                    min-height: 100vh;
                    padding: 0.5rem;
                    background:
                        radial-gradient(circle at top right, rgba(237, 28, 36, 0.12), transparent 35%),
                        #08080b;
                }

                .dashboard-content {
                    width: 100%;
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 65px 20px;
                }

                .dashboard-badge {
                    display: inline-block;
                    padding: 8px 13px;
                    border: 1px solid rgba(237, 28, 36, 0.4);
                    border-radius: 30px;
                    color: #ff555b;
                    background: rgba(237, 28, 36, 0.08);
                    font-size: 12px;
                    letter-spacing: 1px;
                }

                .dashboard-content h1 {
                    font-size: clamp(32px, 5vw, 48px);
                    margin: 22px 0 12px;
                }

                .dashboard-content h1 span {
                    color: #ed1c24;
                }

                .dashboard-description {
                    color: #999;
                    line-height: 1.7;
                    max-width: 600px;
                }

                .dashboard-cards {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                    gap: 20px;
                    margin-top: 45px;
                }

                .dashboard-card {
                    padding: 25px;
                    border: 1px solid #29292f;
                    border-radius: 12px;
                    background: linear-gradient(145deg, #17171d, #101014);
                    transition: 0.25s;
                }

                .dashboard-card:hover {
                    transform: translateY(-5px);
                    border-color: #ed1c24;
                }

                .dashboard-card h3 {
                    margin: 0 0 12px;
                    font-size: 19px;
                }

                .dashboard-card p {
                    color: #999;
                    font-size: 14px;
                    line-height: 1.6;
                }

                .dashboard-card a {
                    display: inline-block;
                    margin-top: 12px;
                    color: #ff555b;
                    text-decoration: none;
                    font-weight: bold;
                    font-size: 14px;
                }

                .dashboard-card a:hover {
                    color: white;
                }

                .dashboard-logout-form {
                    margin-top: 30px;
                }

                .dashboard-logout {
                    background: #ed1c24;
                    color: white;
                    border: none;
                    border-radius: 6px;
                    padding: 11px 20px;
                    font-weight: bold;
                    cursor: pointer;
                }

                .dashboard-logout:hover {
                    background: #c9151c;
                }

                @media (max-width: 600px) {
                    .dashboard-content {
                        padding: 45px 12px;
                    }
                }
            `}</style>

            <Navbar />

            <div className="dashboard-page">
                <main className="dashboard-content">
                    <span className="dashboard-badge">
                        YOUR PERSONAL MOVIE SPACE
                    </span>

                    <h1>
                        Welcome back, <span>{user?.name || 'Movie Lover'}!</span>
                    </h1>

                    <p className="dashboard-description">
                        Your next movie adventure starts here. Explore popular
                        movies, discover new releases, and keep track of the films
                        you want to watch.
                    </p>

                    <section className="dashboard-cards">
                        <div className="dashboard-card">
                            <h3>Discover Movies</h3>
                            <p>
                                Search for movies and find something new to watch.
                            </p>
                            <a href="/discover">Explore Movies →</a>
                        </div>

                        <div className="dashboard-card">
                            <h3>My Watchlist</h3>
                            <p>
                                Keep your favorite movies organized in one place.
                            </p>
                            <a href="/my-watchlist">View Watchlist →</a>
                        </div>

                        <div className="dashboard-card">
                            <h3>Popular Movies</h3>
                            <p>
                                Explore movies that people are watching and
                                talking about.
                            </p>
                            <a href="/movies/popular">See Popular Movies →</a>
                        </div>
                    </section>

                    <form
                        action="/logout"
                        method="POST"
                        className="dashboard-logout-form"
                    >
                        <input
                            type="hidden"
                            name="_token"
                            value={csrfToken || ''}
                        />
                        <button type="submit" className="dashboard-logout">
                            Logout
                        </button>
                    </form>
                </main>
            </div>
        </>
    );
}
