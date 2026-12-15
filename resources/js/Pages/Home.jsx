
import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import Navbar from './Navbar';

export default function Home({ message }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    return (
        <>
            <style>{`
                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    background: #050505;
                    color: white;
                    font-family: Arial, sans-serif;
                }

                .home-page {
                    min-height: 100vh;
                    overflow: hidden;
                    background:
                        radial-gradient(circle at 75% 35%, rgba(237,28,36,.20), transparent 30%),
                        radial-gradient(circle at 15% 80%, rgba(237,28,36,.10), transparent 30%),
                        linear-gradient(135deg, #050505, #0b0b0d 45%, #111116);
                }

                .hero {
                    min-height: 650px;
                    max-width: 1200px;
                    margin: auto;
                    padding: 100px 30px 70px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 50px;
                }

                .hero-content {
                    max-width: 650px;
                }

                .welcome-message {
                    display: inline-block;
                    padding: 10px 18px;
                    margin-bottom: 25px;
                    border: 1px solid rgba(237,28,36,.4);
                    border-radius: 30px;
                    background: rgba(237,28,36,.10);
                    color: #ddd;
                    font-size: 14px;
                }

                .welcome-message span {
                    color: #ed1c24;
                    font-weight: bold;
                }

                .movie-logo {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 25px;
                    font-size: 24px;
                    font-weight: 800;
                }

                .logo-icon {
                    background: #ed1c24;
                    padding: 8px 12px;
                    border-radius: 5px;
                }

                .logo-text span,
                .hero h1 span,
                .section-title h2 span {
                    color: #ed1c24;
                }

                .hero-badge {
                    display: inline-block;
                    padding: 8px 15px;
                    margin-bottom: 20px;
                    border: 1px solid rgba(237,28,36,.4);
                    border-radius: 30px;
                    color: #ed1c24;
                    font-size: 12px;
                    font-weight: bold;
                    letter-spacing: 1.5px;
                    text-transform: uppercase;
                }

                .hero h1 {
                    font-size: clamp(48px, 7vw, 82px);
                    line-height: .95;
                    margin: 0 0 25px;
                    font-weight: 900;
                    letter-spacing: -3px;
                }

                .hero-description {
                    max-width: 600px;
                    color: #a5a5a8;
                    font-size: 17px;
                    line-height: 1.8;
                    margin-bottom: 35px;
                }

                .hero-buttons {
                    display: flex;
                    gap: 14px;
                    flex-wrap: wrap;
                }

                .hero-button {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    padding: 14px 25px;
                    border-radius: 6px;
                    text-decoration: none;
                    font-size: 14px;
                    font-weight: 700;
                    transition: .25s;
                }

                .primary-button {
                    background: #ed1c24;
                    color: white;
                }

                .primary-button:hover {
                    background: #c9151c;
                    transform: translateY(-2px);
                }

                .secondary-button {
                    background: rgba(255,255,255,.04);
                    border: 1px solid #33333a;
                    color: white;
                }

                .secondary-button:hover {
                    border-color: #ed1c24;
                    color: #ed1c24;
                }

                .cinema-art {
                    width: 430px;
                    height: 430px;
                    position: relative;
                    flex-shrink: 0;
                }

                .reel {
                    width: 290px;
                    height: 290px;
                    position: absolute;
                    top: 55px;
                    left: 70px;
                    border-radius: 50%;
                    border: 25px solid #17171b;
                    background: radial-gradient(circle, #ed1c24 0 18px, #111 19px 38px, #ed1c24 39px 46px, #17171b 47px);
                    box-shadow: 0 0 70px rgba(237,28,36,.18);
                }

                .reel::before {
                    content: "";
                    position: absolute;
                    inset: 28px;
                    border-radius: 50%;
                    border: 18px dotted #323238;
                }

                .reel-hole {
                    position: absolute;
                    width: 28px;
                    height: 28px;
                    background: #050505;
                    border-radius: 50%;
                    border: 5px solid #ed1c24;
                }

                .hole-1 { top: 38px; left: 105px; }
                .hole-2 { bottom: 38px; left: 105px; }
                .hole-3 { left: 35px; top: 115px; }
                .hole-4 { right: 35px; top: 115px; }

                .film-strip {
                    position: absolute;
                    width: 520px;
                    height: 70px;
                    background: #111114;
                    border-top: 8px solid #27272c;
                    border-bottom: 8px solid #27272c;
                    transform: rotate(-25deg);
                    right: -75px;
                    bottom: 45px;
                    opacity: .85;
                }

                .clapper {
                    position: absolute;
                    width: 190px;
                    height: 115px;
                    left: -15px;
                    bottom: 45px;
                    background: #151519;
                    border: 1px solid #333;
                    border-radius: 8px;
                    transform: rotate(-8deg);
                    box-shadow: 0 20px 40px rgba(0,0,0,.5);
                }

                .clapper-top {
                    height: 30px;
                    background: repeating-linear-gradient(120deg, #ed1c24 0 20px, white 20px 40px);
                    border-radius: 7px 7px 0 0;
                }

                .clapper-text {
                    padding: 18px;
                    color: #888;
                    font-size: 11px;
                    letter-spacing: 2px;
                }

                .features {
                    max-width: 1200px;
                    margin: auto;
                    padding: 30px 30px 90px;
                }

                .section-title {
                    text-align: center;
                    margin-bottom: 40px;
                }

                .section-title h2 {
                    font-size: 32px;
                    margin-bottom: 10px;
                }

                .section-title p {
                    color: #777;
                    font-size: 14px;
                }

                .feature-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 20px;
                }

                .feature-card {
                    display: block;
                    padding: 30px;
                    background: linear-gradient(145deg, rgba(255,255,255,.05), rgba(255,255,255,.015));
                    border: 1px solid #26262b;
                    border-radius: 10px;
                    transition: .3s;
                    color: white;
                    text-decoration: none;
                    cursor: pointer;
                }

                .feature-card:hover {
                    transform: translateY(-5px);
                    border-color: rgba(237,28,36,.7);
                    background: linear-gradient(145deg, rgba(237,28,36,.12), rgba(255,255,255,.02));
                    box-shadow: 0 10px 30px rgba(237,28,36,.10);
                }

                .feature-card:focus-visible {
                    outline: 2px solid #ed1c24;
                    outline-offset: 4px;
                }

                .feature-icon {
                    font-size: 28px;
                    margin-bottom: 20px;
                }

                .feature-card h3 {
                    margin-bottom: 10px;
                    font-size: 19px;
                }

                .feature-card p {
                    color: #888;
                    line-height: 1.7;
                    font-size: 14px;
                }

                @media (max-width: 900px) {
                    .hero {
                        flex-direction: column;
                        text-align: center;
                        padding-top: 70px;
                    }

                    .hero-description {
                        margin-left: auto;
                        margin-right: auto;
                    }

                    .hero-buttons {
                        justify-content: center;
                    }

                    .cinema-art {
                        transform: scale(.85);
                        margin-top: -30px;
                    }

                    .feature-grid {
                        grid-template-columns: 1fr;
                    }
                }

                @media (max-width: 600px) {
                    .hero h1 {
                        font-size: 50px;
                        letter-spacing: -2px;
                    }

                    .hero-description {
                        font-size: 15px;
                    }

                    .cinema-art {
                        transform: scale(.65);
                        margin-top: -60px;
                        margin-bottom: -70px;
                    }

                    .hero-buttons {
                        flex-direction: column;
                    }

                    .hero-button {
                        width: 100%;
                    }
                }
            `}</style>

            <Navbar />

            <main className="home-page">
                <section className="hero">
                    <div className="hero-content">

                        {user && (
                            <div className="welcome-message">
                                Welcome back, <span>{user.name}</span>!
                            </div>
                        )}

                        <div className="movie-logo">
                            <div className="logo-icon">🎬</div>
                            <div className="logo-text">
                                Movie<span>Explorer</span>
                            </div>
                        </div>

                        <div className="hero-badge">
                            Your Movie Destination
                        </div>

                        <h1>
                            Your Next
                            <span> Movie </span>
                            Starts Here.
                        </h1>

                        <p className="hero-description">
                            Discover popular movies, explore what's
                            playing now, find upcoming releases, and
                            save your favorite movies to your personal
                            watchlist.
                        </p>

                        <div className="hero-buttons">
                            <Link href="/movies/popular" className="hero-button primary-button">
                                🎬 Explore Movies
                            </Link>

                            <Link href="/discover/now-playing" className="hero-button secondary-button">
                                ▶ Now Playing
                            </Link>
                        </div>
                    </div>

                    <div className="cinema-art">
                        <div className="reel">
                            <div className="reel-hole hole-1"></div>
                            <div className="reel-hole hole-2"></div>
                            <div className="reel-hole hole-3"></div>
                            <div className="reel-hole hole-4"></div>
                        </div>

                        <div className="film-strip"></div>

                        <div className="clapper">
                            <div className="clapper-top"></div>
                            <div className="clapper-text">
                                MOVIE EXPLORER
                                <br />
                                ONE MOVIE AT A TIME
                            </div>
                        </div>
                    </div>
                </section>

                <section className="features">
                    <div className="section-title">
                        <h2>
                            Everything You Need to
                            <span> Explore Movies</span>
                        </h2>
                        <p>Find your next favorite movie in one place.</p>
                    </div>

                    <div className="feature-grid">
                        <Link href="/discover" className="feature-card">
                            <div className="feature-icon">🔎</div>
                            <h3>Discover Movies</h3>
                            <p>
                                Search for movies and find titles
                                that match what you want to watch.
                            </p>
                        </Link>

                        <Link href="/movies/popular" className="feature-card">
                            <div className="feature-icon">🎥</div>
                            <h3>Explore Categories</h3>
                            <p>
                                Browse popular, now playing, upcoming,
                                and top-rated movies from TMDB.
                            </p>
                        </Link>

                        <Link href="/my-watchlist" className="feature-card">
                            <div className="feature-icon">⭐</div>
                            <h3>Build Your Watchlist</h3>
                            <p>
                                Save movies you want to watch and
                                keep track of movies you have seen.
                            </p>
                        </Link>
                    </div>
                </section>
            </main>
        </>
    );
}
