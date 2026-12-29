
import React from 'react';
import { Link, usePage, router } from '@inertiajs/react';

export default function Navbar() {
    const { auth } = usePage().props;
    const user = auth?.user;

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <>
            <style>{`
                .main-navbar {
                    width: 100%;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 18px;
                    padding: 18px 5%;
                    background: #08080b;
                    border-bottom: 1px solid #24242a;
                    font-family: Arial, sans-serif;
                }

                .navbar-logo {
                    color: white;
                    font-size: 21px;
                    font-weight: bold;
                    text-decoration: none;
                    white-space: nowrap;
                }

                .navbar-logo span {
                    color: #ed1c24;
                }

                .navbar-links {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 20px;
                }

                .navbar-links a {
                    color: #aaa;
                    text-decoration: none;
                    font-size: 13px;
                    transition: color .2s;
                }

                .navbar-links a:hover {
                    color: #ed1c24;
                }

                .navbar-account {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .navbar-account a,
                .navbar-account button {
                    padding: 9px 14px;
                    border-radius: 5px;
                    color: white;
                    text-decoration: none;
                    font-size: 13px;
                    cursor: pointer;
                }

                .navbar-register {
                    background: #ed1c24;
                }

                .navbar-register:hover {
                    background: #c9151c;
                }

                .navbar-logout {
                    background: transparent;
                    border: 1px solid #555;
                }

                .navbar-logout:hover {
                    background: #ed1c24;
                    border-color: #ed1c24;
                }

                @media (max-width: 700px) {
                    .main-navbar {
                        justify-content: center;
                    }

                    .navbar-links {
                        justify-content: center;
                        gap: 14px;
                    }
                }
            `}</style>

            <nav className="main-navbar">
                <Link href="/" className="navbar-logo text-white font-bold whitespace-nowrap">
                    MOVIE<span>EXPLORER</span>
                </Link>

                <div className="navbar-links">
                    <Link href="/">Home</Link>
                    <Link href="/discover">Discover</Link>
                    <Link href="/movies/popular">Popular</Link>
                    <Link href="/discover/now-playing">Now Playing</Link>
                    <Link href="/discover/upcoming">Upcoming</Link>
                    <Link href="/discover/top-rated">Top Rated</Link>

                    {user && (
                        <Link href="/my-watchlist">My Watchlist</Link>
                    )}
                </div>

                <div className="navbar-account">
                    {user ? (
                        <button
                            type="button"
                            className="navbar-logout"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    ) : (
                        <>
                            <Link href="/login">Login</Link>
                            <Link href="/register" className="navbar-register">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </nav>
        </>
    );
}
