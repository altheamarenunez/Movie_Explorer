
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

                .logo-text span,
                .hero h1 span,
                .section-title h2 span {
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

                @media (max-width: 900px) {
                    .cinema-art {
                        transform: scale(.85);
                        margin-top: -30px;
                    }
                }

                @media (max-width: 600px) {
                    .cinema-art {
                        transform: scale(.65);
                        margin-top: -60px;
                        margin-bottom: -70px;
                    }
                }
            `}</style>

            <Navbar />

            <main className="home-page">
                <section className="mx-auto flex min-h-[650px] max-w-[1200px] flex-col items-center justify-between gap-[50px] px-[30px] pb-[70px] pt-[70px] text-center min-[901px]:flex-row min-[901px]:pt-[100px] min-[901px]:text-left">

                    <div className="w-full max-w-[650px]">

                        {user && (
                            <div className="mb-[25px] inline-block rounded-full border border-[rgba(237,28,36,0.4)] bg-[rgba(237,28,36,0.10)] px-[18px] py-[10px] text-sm text-[#ddd]">
                                Welcome back, <span className="font-bold text-[#ed1c24]">{user.name}</span>!
                            </div>
                        )}

                        <div className="mb-[25px] flex items-center justify-center gap-3 text-2xl font-extrabold min-[901px]:justify-start">
                            <div className="rounded-[5px] bg-[#ed1c24] px-3 py-2">
                                🎬
                            </div>
                            <div className="logo-text">
                                Movie<span>Explorer</span>
                            </div>
                        </div>

                        <div className="mb-5 inline-block rounded-full border border-[rgba(237,28,36,0.4)] px-[15px] py-2 text-xs font-bold uppercase tracking-[1.5px] text-[#ed1c24]">
                            Your Movie Destination
                        </div>

                        <h1 className="mb-[25px] text-[50px] font-black leading-[0.95] tracking-[-2px] min-[601px]:text-[clamp(48px,7vw,82px)] min-[601px]:tracking-[-3px]">
                            Your Next
                            <span> Movie </span>
                            Starts Here.
                        </h1>

                        <p className="mx-auto mb-[35px] max-w-[600px] text-[15px] leading-[1.8] text-[#a5a5a8] min-[601px]:text-[17px] min-[901px]:mx-0">
                            Discover popular movies, explore what's
                            playing now, find upcoming releases, and
                            save your favorite movies to your personal
                            watchlist.
                        </p>

                        <div className="flex flex-col flex-wrap justify-center gap-[14px] min-[601px]:flex-row min-[901px]:justify-start">
                            <Link
                                href="/movies/popular"
                                className="inline-flex w-full items-center justify-center rounded-md bg-[#ed1c24] px-[25px] py-[14px] text-sm font-bold text-white no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#c9151c] min-[601px]:w-auto"
                            >
                                Explore Movies
                            </Link>

                            <Link
                                href="/discover/now-playing"
                                className="inline-flex w-full items-center justify-center rounded-md border border-[#33333a] bg-[rgba(255,255,255,0.04)] px-[25px] py-[14px] text-sm font-bold text-white no-underline transition duration-200 hover:border-[#ed1c24] hover:text-[#ed1c24] min-[601px]:w-auto"
                            >
                                Now Playing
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

                <section className="mx-auto max-w-[1200px] px-[30px] pb-[90px] pt-[30px]">

                    <div className="mb-10 text-center">
                        <h2 className="mb-[10px] text-[32px] font-bold">
                            Everything You Need to
                            <span> Explore Movies</span>
                        </h2>
                        <p className="text-sm text-[#777]">
                            Find your next favorite movie in one place.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 min-[901px]:grid-cols-3">

                        <Link
                            href="/discover"
                            className="block cursor-pointer rounded-[10px] border border-[#26262b] bg-[linear-gradient(145deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))] p-[30px] text-white no-underline transition duration-300 hover:-translate-y-[5px] hover:border-[rgba(237,28,36,0.7)] hover:bg-[linear-gradient(145deg,rgba(237,28,36,0.12),rgba(255,255,255,0.02))] hover:shadow-[0_10px_30px_rgba(237,28,36,0.10)] focus-visible:outline-2 focus-visible:outline-[#ed1c24] focus-visible:outline-offset-4"
                        >
                            <div className="mb-5 text-[28px]">🔎</div>
                            <h3 className="mb-[10px] text-[19px] font-bold">
                                Discover Movies
                            </h3>
                            <p className="text-sm leading-[1.7] text-[#888]">
                                Search for movies and find titles
                                that match what you want to watch.
                            </p>
                        </Link>

                        <Link
                            href="/movies/popular"
                            className="block cursor-pointer rounded-[10px] border border-[#26262b] bg-[linear-gradient(145deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))] p-[30px] text-white no-underline transition duration-300 hover:-translate-y-[5px] hover:border-[rgba(237,28,36,0.7)] hover:bg-[linear-gradient(145deg,rgba(237,28,36,0.12),rgba(255,255,255,0.02))] hover:shadow-[0_10px_30px_rgba(237,28,36,0.10)] focus-visible:outline-2 focus-visible:outline-[#ed1c24] focus-visible:outline-offset-4"
                        >
                            <div className="mb-5 text-[28px]">🎥</div>
                            <h3 className="mb-[10px] text-[19px] font-bold">
                                Explore Categories
                            </h3>
                            <p className="text-sm leading-[1.7] text-[#888]">
                                Browse popular, now playing, upcoming,
                                and top-rated movies from TMDB.
                            </p>
                        </Link>

                        <Link
                            href="/my-watchlist"
                            className="block cursor-pointer rounded-[10px] border border-[#26262b] bg-[linear-gradient(145deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))] p-[30px] text-white no-underline transition duration-300 hover:-translate-y-[5px] hover:border-[rgba(237,28,36,0.7)] hover:bg-[linear-gradient(145deg,rgba(237,28,36,0.12),rgba(255,255,255,0.02))] hover:shadow-[0_10px_30px_rgba(237,28,36,0.10)] focus-visible:outline-2 focus-visible:outline-[#ed1c24] focus-visible:outline-offset-4"
                        >
                            <div className="mb-5 text-[28px]">⭐</div>
                            <h3 className="mb-[10px] text-[19px] font-bold">
                                Build Your Watchlist
                            </h3>
                            <p className="text-sm leading-[1.7] text-[#888]">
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
