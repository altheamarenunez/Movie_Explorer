
import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';

export default function Movies({ category = 'popular' }) {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const categories = {
        popular: {
            title: 'Popular Movies',
            label: 'TRENDING NOW',
            description: 'Discover movies everyone is talking about.',
            endpoint: '/movies',
        },
        'now-playing': {
            title: 'Now Playing',
            label: 'IN THEATERS',
            description: 'Explore movies currently showing.',
            endpoint: '/movies/now-playing',
        },
        upcoming: {
            title: 'Upcoming Movies',
            label: 'COMING SOON',
            description: 'Get ready for movies arriving soon.',
            endpoint: '/movies/upcoming',
        },
        'top-rated': {
            title: 'Top Rated Movies',
            label: 'HIGHEST RATED',
            description: 'Explore some of the highest-rated movies.',
            endpoint: '/movies/top-rated',
        },
    };

    const selected = categories[category] || categories.popular;

    useEffect(() => {
        const loadMovies = async () => {
            setLoading(true);
            setError('');

            try {
                const response = await fetch(selected.endpoint);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Unable to load movies.');
                }

                setMovies(data.movies || []);
            } catch (err) {
                setError(err.message || 'Something went wrong.');
            } finally {
                setLoading(false);
            }
        };

        loadMovies();
    }, [selected.endpoint]);

    const addToWatchlist = async (movie) => {
        const token = document.querySelector('meta[name="csrf-token"]')?.content;

        if (!token) {
            alert('CSRF token is missing. Please check your main Blade file.');
            return;
        }

        try {
            const response = await fetch('/watchlist', {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': token,
                },
                body: JSON.stringify({
                    movie_id: movie.id,
                    movie_title: movie.title,
                    poster_path: movie.poster_path,
                }),
            });

            if (response.status === 401) {
                window.location.href = '/login';
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Unable to add movie.');
            }

            alert('Movie added to your watchlist!');
        } catch (err) {
            alert(err.message || 'Something went wrong.');
        }
    };

    const watchTrailer = (title) => {
        window.open(
            `https://www.youtube.com/results?search_query=${encodeURIComponent(title + ' official trailer')}`,
            '_blank'
        );
    };

    return (
        <>
            <Navbar />

            <div className="movies-page">
                <style>{`
                    * {
                        box-sizing: border-box;
                    }

                    body {
                        margin: 0;
                        background: #08080b;
                        color: white;
                        font-family: Arial, sans-serif;
                    }

                    .movies-page {
                        min-height: 100vh;
                        padding: 0.5rem;
                        background: #08080b;
                    }

                    .movies-header {
                        padding: 65px 5% 35px;
                        background:
                            radial-gradient(circle at top right, rgba(237,28,36,.16), transparent 45%),
                            #08080b;
                    }

                    .movies-label {
                        color: #ed1c24;
                        font-size: 12px;
                        font-weight: bold;
                        letter-spacing: 2px;
                    }

                    .movies-header h1 {
                        font-size: clamp(32px, 5vw, 48px);
                        margin: 15px 0;
                    }

                    .movies-header h1 span {
                        color: #ed1c24;
                    }

                    .movies-header p {
                        color: #999;
                        line-height: 1.6;
                    }

                    .movies-section {
                        padding: 25px 5% 65px;
                    }

                    .movies-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
                        gap: 22px;
                    }

                    .movie-card {
                        overflow: hidden;
                        background: #151519;
                        border: 1px solid #29292f;
                        border-radius: 10px;
                        transition: .25s;
                    }

                    .movie-card:hover {
                        transform: translateY(-5px);
                        border-color: #ed1c24;
                    }

                    .movie-poster {
                        width: 100%;
                        aspect-ratio: 2 / 3;
                        object-fit: cover;
                        display: block;
                        background: #222;
                    }

                    .movie-info {
                        padding: 14px;
                    }

                    .movie-info h3 {
                        margin: 0 0 9px;
                        font-size: 15px;
                        line-height: 1.4;
                    }

                    .movie-date {
                        color: #999;
                        font-size: 12px;
                    }

                    .movie-rating {
                        margin-top: 10px;
                        color: #ffc107;
                        font-size: 13px;
                    }

                    .movie-actions {
                        display: flex;
                        flex-direction: column;
                        gap: 8px;
                        margin-top: 15px;
                    }

                    .movie-actions button {
                        width: 100%;
                        padding: 10px;
                        border: none;
                        border-radius: 5px;
                        cursor: pointer;
                        font-weight: bold;
                        font-size: 12px;
                    }

                    .watchlist-btn {
                        background: #ed1c24;
                        color: white;
                    }

                    .trailer-btn {
                        background: #29292f;
                        color: white;
                    }

                    .movie-actions button:hover {
                        opacity: .8;
                    }

                    .movies-message {
                        text-align: center;
                        padding: 60px 15px;
                        color: #aaa;
                    }

                    @media (max-width: 500px) {
                        .movies-grid {
                            grid-template-columns: repeat(2, minmax(0, 1fr));
                            gap: 12px;
                        }

                        .movies-header {
                            padding: 45px 15px 25px;
                        }

                        .movies-section {
                            padding: 20px 10px 45px;
                        }
                    }
                `}</style>

                <header className="movies-header">
                    <span className="movies-label">{selected.label}</span>
                    <h1>
                        {selected.title.split(' ').slice(0, -1).join(' ')}{' '}
                        <span>{selected.title.split(' ').slice(-1)}</span>
                    </h1>
                    <p>{selected.description}</p>
                </header>

                <section className="movies-section">
                    {loading && (
                        <div className="movies-message">Loading movies...</div>
                    )}

                    {error && (
                        <div className="movies-message">{error}</div>
                    )}

                    {!loading && !error && movies.length === 0 && (
                        <div className="movies-message">No movies found.</div>
                    )}

                    {!loading && !error && movies.length > 0 && (
                        <div className="movies-grid">
                            {movies.map((movie) => (
                                <article className="movie-card" key={movie.id}>
                                    <img
                                        className="movie-poster"
                                        src={
                                            movie.poster_path
                                                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                                : 'https://placehold.co/500x750/151519/ffffff?text=No+Poster'
                                        }
                                        alt={movie.title}
                                    />

                                    <div className="movie-info">
                                        <h3>{movie.title}</h3>

                                        <div className="movie-date">
                                            {movie.release_date || 'Release date unavailable'}
                                        </div>

                                        <div className="movie-rating">
                                            ★ {Number(movie.vote_average || 0).toFixed(1)} / 10
                                        </div>

                                        <div className="movie-actions">
                                            <button
                                                className="watchlist-btn"
                                                onClick={() => addToWatchlist(movie)}
                                            >
                                                + Watchlist
                                            </button>

                                            <button
                                                className="trailer-btn"
                                                onClick={() => watchTrailer(movie.title)}
                                            >
                                                Watch Trailer
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </>
    );
}
