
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

                .discover-page {
                    min-height: 100vh;
                    padding: 0 30px;
                    background:
                        radial-gradient(circle at 75% 20%, rgba(237,28,36,.12), transparent 30%),
                        linear-gradient(135deg, #050505, #0b0b0d);
                }

                .page-container {
                    max-width: 1200px;
                    margin: auto;
                }

                .discover-hero {
                    padding: 70px 0 40px;
                }

                .discover-badge {
                    display: inline-block;
                    padding: 7px 14px;
                    border: 1px solid rgba(237,28,36,.4);
                    border-radius: 20px;
                    color: #ed1c24;
                    font-size: 12px;
                    font-weight: bold;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    margin-bottom: 18px;
                }

                .discover-hero h1 {
                    font-size: 52px;
                    line-height: 1;
                    margin-bottom: 18px;
                }

                .discover-hero h1 span {
                    color: #ed1c24;
                }

                .discover-hero p {
                    color: #999;
                    line-height: 1.7;
                    max-width: 650px;
                    margin-bottom: 30px;
                }

                .search-box {
                    display: flex;
                    width: 100%;
                    max-width: 750px;
                    gap: 10px;
                }

                .search-box input {
                    flex: 1;
                    min-width: 0;
                    padding: 16px 18px;
                    background: #151519;
                    border: 1px solid #33333a;
                    border-radius: 6px;
                    color: white;
                    font-size: 15px;
                    outline: none;
                }

                .search-box input:focus {
                    border-color: #ed1c24;
                    box-shadow: 0 0 0 2px rgba(237,28,36,.1);
                }

                .search-box button {
                    padding: 16px 28px;
                    background: #ed1c24;
                    border: none;
                    border-radius: 6px;
                    color: white;
                    font-weight: bold;
                    cursor: pointer;
                }

                .search-box button:hover {
                    background: #c9151c;
                }

                .search-box button:disabled {
                    opacity: .6;
                    cursor: not-allowed;
                }

                .results-section {
                    margin-top: 20px;
                    padding-bottom: 80px;
                }

                .results-header {
                    margin-bottom: 25px;
                }

                .results-header h2 {
                    font-size: 30px;
                    margin-bottom: 5px;
                }

                .results-header p {
                    color: #777;
                    margin: 0;
                }

                .loading-message,
                .no-results {
                    padding: 50px 20px;
                    text-align: center;
                    color: #888;
                    background: #111114;
                    border: 1px solid #242428;
                    border-radius: 8px;
                }

                .error-message {
                    padding: 20px;
                    text-align: center;
                    color: #ff6b6b;
                    background: rgba(237,28,36,.08);
                    border: 1px solid rgba(237,28,36,.3);
                    border-radius: 8px;
                }

                .no-results h3 {
                    color: white;
                }

                .movie-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
                    gap: 22px;
                }

                .movie-card {
                    overflow: hidden;
                    background: #151519;
                    border: 1px solid #27272c;
                    border-radius: 8px;
                    transition: .25s;
                    min-width: 0;
                }

                .movie-card:hover {
                    transform: translateY(-5px);
                    border-color: rgba(237,28,36,.5);
                    box-shadow: 0 15px 35px rgba(0,0,0,.35);
                }

                .movie-poster {
                    width: 100%;
                    height: 270px;
                    display: block;
                    object-fit: cover;
                    background: #0d0d0f;
                }

                .movie-info {
                    padding: 15px;
                }

                .movie-title {
                    font-size: 16px;
                    line-height: 1.4;
                    margin: 0 0 8px;
                    color: white;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                .movie-date {
                    color: #777;
                    font-size: 13px;
                    margin-bottom: 7px;
                }

                .movie-rating {
                    color: #ed1c24;
                    font-size: 14px;
                    font-weight: bold;
                    margin-bottom: 14px;
                }

                .movie-actions {
                    display: flex;
                    gap: 7px;
                }

                .small-button {
                    flex: 1;
                    padding: 9px 5px;
                    background: #222226;
                    border: 1px solid #33333a;
                    color: white;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 11px;
                    font-weight: bold;
                }

                .small-button:hover {
                    border-color: #ed1c24;
                    color: #ed1c24;
                }

                @media (max-width: 600px) {
                    .discover-page {
                        padding: 0 16px;
                    }

                    .discover-hero {
                        padding-top: 45px;
                    }

                    .discover-hero h1 {
                        font-size: 40px;
                    }

                    .search-box {
                        flex-direction: column;
                    }

                    .search-box button {
                        width: 100%;
                    }

                    .movie-grid {
                        grid-template-columns: repeat(2, 1fr);
                        gap: 12px;
                    }

                    .movie-poster {
                        height: 230px;
                    }

                    .movie-info {
                        padding: 10px;
                    }
                }
            `}</style>

            <Navbar />

            <main className="discover-page">
                <div className="page-container">
                    <section className="discover-hero">
                        <div className="discover-badge">
                            🎬 Movie Search
                        </div>

                        <h1>
                            Discover <span>Movies.</span>
                        </h1>

                        <p>
                            Search for your favorite movies and discover
                            something new to watch. Enter a movie title
                            below to get started.
                        </p>

                        <form className="search-box" onSubmit={searchMovies}>
                            <input
                                type="text"
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder="Search for a movie..."
                                autoComplete="off"
                            />

                            <button type="submit" disabled={loading}>
                                {loading ? 'Searching...' : '🔎 Search'}
                            </button>
                        </form>
                    </section>

                    {!searched && (
                        <div className="loading-message">
                            🔎 Search for a movie above to get started.
                        </div>
                    )}

                    {searched && (
                        <section className="results-section">
                            <div className="results-header">
                                <h2>Search Results</h2>
                                <p>
                                    Results for "{query}"
                                </p>
                            </div>

                            {loading && (
                                <div className="loading-message">
                                    🔎 Searching for movies...
                                </div>
                            )}

                            {error && (
                                <div className="error-message">
                                    <strong>
                                        Unable to search for movies.
                                    </strong>
                                    <p>{error}</p>
                                    <p>
                                        Please check your Laravel backend
                                        and TMDB connection.
                                    </p>
                                </div>
                            )}

                            {!loading && !error && movies.length === 0 && (
                                <div className="no-results">
                                    <h3>No Movies Found</h3>
                                    <p>
                                        Try searching for another movie title.
                                    </p>
                                </div>
                            )}

                            {!loading && !error && movies.length > 0 && (
                                <div className="movie-grid">
                                    {movies.map((movie) => (
                                        <article
                                            className="movie-card"
                                            key={movie.id}
                                        >
                                            <img
                                                src={
                                                    movie.poster_path
                                                        ? IMAGE_URL + movie.poster_path
                                                        : ''
                                                }
                                                alt={movie.title || 'Movie poster'}
                                                className="movie-poster"
                                                onError={(event) => {
                                                    event.currentTarget.style.visibility = 'hidden';
                                                }}
                                            />

                                            <div className="movie-info">
                                                <h3 className="movie-title">
                                                    {movie.title || movie.original_title}
                                                </h3>

                                                <p className="movie-date">
                                                    {movie.release_date || 'Release date unknown'}
                                                </p>

                                                <p className="movie-rating">
                                                    ★ {Number(movie.vote_average || 0).toFixed(1)}
                                                </p>

                                                <div className="movie-actions">
                                                    <button
                                                        className="small-button"
                                                        onClick={() => addToWatchlist(movie)}
                                                    >
                                                        + Watchlist
                                                    </button>

                                                    <button
                                                        className="small-button"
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
