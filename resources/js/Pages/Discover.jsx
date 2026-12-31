
import React, { useState } from 'react';
import Navbar from './Navbar';

const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';

export default function Discover() {
    const [query, setQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [searched, setSearched] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    async function searchMovies(event) {
        event.preventDefault();

        const searchQuery = query.trim();

        if (!searchQuery) {
            alert('Please enter a movie title.');
            return;
        }

        setLoading(true);
        setError('');
        setSearched(true);
        setMovies([]);

        try {
            const response = await fetch(
                `/movies/search?query=${encodeURIComponent(searchQuery)}`,
                {
                    headers: {
                        Accept: 'application/json',
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Unable to search for movies.'
                );
            }

            setMovies(data.movies || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function addToWatchlist(movie) {
        try {
            const csrfToken = document.querySelector(
                'meta[name="csrf-token"]'
            )?.getAttribute('content');

            if (!csrfToken) {
                alert('CSRF token not found. Please refresh the page.');
                return;
            }

            const response = await fetch('/watchlist', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-CSRF-TOKEN': csrfToken,
                },
                body: JSON.stringify({
                    movie_id: movie.id,
                    movie_title: movie.title,
                    poster_path: movie.poster_path || '',
                }),
            });

            if (response.status === 401) {
                alert('Please login first to use your watchlist.');
                window.location.href = '/login';
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Unable to add movie.'
                );
            }

            alert('Movie added to your watchlist!');
        } catch (err) {
            alert(err.message);
        }
    }

    function watchTrailer(title) {
        const search = encodeURIComponent(
            `${title} official trailer`
        );

        window.open(
            `https://www.youtube.com/results?search_query=${search}`,
            '_blank',
            'noopener,noreferrer'
        );
    }

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-[radial-gradient(circle_at_75%_20%,rgba(237,28,36,0.12),transparent_30%),linear-gradient(135deg,#050505,#0b0b0d)] px-4 text-white sm:px-[30px]">
                <div className="mx-auto max-w-[1200px]">
                    <section className="pb-10 pt-12 sm:pt-[70px]">
                        <div className="mb-[18px] inline-block rounded-full border border-[rgba(237,28,36,0.4)] px-[14px] py-[7px] text-xs font-bold uppercase tracking-wider text-[#ed1c24]">
                            🎬 Movie Search
                        </div>

                        <h1 className="mb-[18px] text-[40px] font-bold leading-none sm:text-[52px]">
                            Discover <span className="text-[#ed1c24]">Movies.</span>
                        </h1>

                        <p className="mb-[30px] max-w-[650px] leading-[1.7] text-[#999]">
                            Search for your favorite movies and discover
                            something new to watch. Enter a movie title
                            below to get started.
                        </p>

                        <form
                            className="flex w-full max-w-[750px] flex-col gap-2.5 sm:flex-row"
                            onSubmit={searchMovies}
                        >
                            <input
                                type="text"
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder="Search for a movie..."
                                autoComplete="off"
                                className="min-w-0 flex-1 rounded-md border border-[#33333a] bg-[#151519] px-[18px] py-4 text-[15px] text-white outline-none transition focus:border-[#ed1c24] focus:ring-2 focus:ring-[rgba(237,28,36,0.1)]"
                            />

                            <button
                                type="submit"
                                disabled={loading}
                                className="rounded-md bg-[#ed1c24] px-7 py-4 font-bold text-white transition hover:bg-[#c9151c] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? 'Searching...' : '🔎 Search'}
                            </button>
                        </form>
                    </section>

                    {!searched && (
                        <div className="rounded-lg border border-[#242428] bg-[#111114] px-5 py-[50px] text-center text-[#888]">
                            🔎 Search for a movie above to get started.
                        </div>
                    )}

                    {searched && (
                        <section className="mt-5 pb-20">
                            <div className="mb-[25px]">
                                <h2 className="mb-[5px] text-3xl font-bold">
                                    Search Results
                                </h2>

                                <p className="text-[#777]">
                                    Results for "{query}"
                                </p>
                            </div>

                            {loading && (
                                <div className="rounded-lg border border-[#242428] bg-[#111114] px-5 py-[50px] text-center text-[#888]">
                                    🔎 Searching for movies...
                                </div>
                            )}

                            {error && (
                                <div className="rounded-lg border border-[rgba(237,28,36,0.3)] bg-[rgba(237,28,36,0.08)] p-5 text-center text-[#ff6b6b]">
                                    <strong>
                                        Unable to search for movies.
                                    </strong>

                                    <p className="mt-2">{error}</p>

                                    <p className="mt-2">
                                        Please check your Laravel backend
                                        and TMDB connection.
                                    </p>
                                </div>
                            )}

                            {!loading && !error && movies.length === 0 && (
                                <div className="rounded-lg border border-[#242428] bg-[#111114] px-5 py-[50px] text-center text-[#888]">
                                    <h3 className="mb-2 text-lg font-bold text-white">
                                        No Movies Found
                                    </h3>

                                    <p>
                                        Try searching for another movie title.
                                    </p>
                                </div>
                            )}

                            {!loading && !error && movies.length > 0 && (
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(180px,1fr))] sm:gap-[22px]">
                                    {movies.map((movie) => (
                                        <article
                                            className="group min-w-0 overflow-hidden rounded-lg border border-[#27272c] bg-[#151519] transition duration-300 hover:-translate-y-1 hover:border-[rgba(237,28,36,0.5)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.35)]"
                                            key={movie.id}
                                        >
                                            <img
                                                src={
                                                    movie.poster_path
                                                        ? IMAGE_URL + movie.poster_path
                                                        : ''
                                                }
                                                alt={movie.title || 'Movie poster'}
                                                className="block h-[230px] w-full bg-[#0d0d0f] object-cover sm:h-[270px]"
                                                onError={(event) => {
                                                    event.currentTarget.style.visibility = 'hidden';
                                                }}
                                            />

                                            <div className="p-2.5 sm:p-[15px]">
                                                <h3 className="mb-2 line-clamp-2 text-base font-bold leading-[1.4] text-white">
                                                    {movie.title || movie.original_title}
                                                </h3>

                                                <p className="mb-[7px] text-[13px] text-[#777]">
                                                    {movie.release_date || 'Release date unknown'}
                                                </p>

                                                <p className="mb-[14px] text-sm font-bold text-[#ed1c24]">
                                                    ★ {Number(movie.vote_average || 0).toFixed(1)}
                                                </p>

                                                <div className="flex gap-[7px]">
                                                    <button
                                                        className="flex-1 rounded-[5px] border border-[#33333a] bg-[#222226] px-1 py-[9px] text-[11px] font-bold text-white transition hover:border-[#ed1c24] hover:text-[#ed1c24]"
                                                        onClick={() => addToWatchlist(movie)}
                                                    >
                                                        + Watchlist
                                                    </button>

                                                    <button
                                                        className="flex-1 rounded-[5px] border border-[#33333a] bg-[#222226] px-1 py-[9px] text-[11px] font-bold text-white transition hover:border-[#ed1c24] hover:text-[#ed1c24]"
                                                        onClick={() => watchTrailer(movie.title)}
                                                    >
                                                        Trailer
                                                    </button>
                                                </div>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </section>
                    )}
                </div>
            </main>
        </>
    );
}
