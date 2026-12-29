import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';

export default function Watchlist() {
    const [movies, setMovies] = useState([]);
    const [filter, setFilter] = useState('All');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [reviewDrafts, setReviewDrafts] = useState({});
    const [savingReviews, setSavingReviews] = useState({});

    const csrfToken = document
        .querySelector('meta[name="csrf-token"]')
        ?.getAttribute('content');

    const fetchMovies = async () => {
        try {
            setLoading(true);

            const response = await fetch('/watchlist', {
                headers: { Accept: 'application/json' },
                credentials: 'same-origin',
            });

            if (!response.ok) {
                throw new Error('Unable to load your watchlist.');
            }

            const data = await response.json();
            setMovies(data);
            setError('');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMovies();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            const response = await fetch(`/watchlist/${id}`, {
                method: 'PUT',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-CSRF-TOKEN': csrfToken,
                },
                body: JSON.stringify({ status }),
            });

            if (!response.ok) {
                throw new Error('Failed to update movie status.');
            }

            await fetchMovies();
        } catch (err) {
            setError(err.message);
        }
    };

    const saveReview = async (movie) => {
        const review = (reviewDrafts[movie.id] ?? movie.review ?? '').trim();

        if (!review) {
            setError('Please write a review before saving.');
            return;
        }

        try {
            setSavingReviews((previous) => ({
                ...previous,
                [movie.id]: true,
            }));
            setError('');

            const response = await fetch(`/watchlist/${movie.id}`, {
                method: 'PUT',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-CSRF-TOKEN': csrfToken,
                },
                body: JSON.stringify({ review }),
            });

            if (!response.ok) {
                const data = await response.json().catch(() => ({}));
                throw new Error(
                    data.message || 'Failed to save your review.'
                );
            }

            setReviewDrafts((previous) => ({
                ...previous,
                [movie.id]: review,
            }));

            await fetchMovies();
            window.alert('Your review has been saved!');
        } catch (err) {
            setError(err.message);
        } finally {
            setSavingReviews((previous) => ({
                ...previous,
                [movie.id]: false,
            }));
        }
    };

    const removeMovie = async (id) => {
        if (!window.confirm('Remove this movie from your watchlist?')) {
            return;
        }

        try {
            const response = await fetch(`/watchlist/${id}`, {
                method: 'DELETE',
                credentials: 'same-origin',
                headers: {
                    Accept: 'application/json',
                    'X-CSRF-TOKEN': csrfToken,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to remove movie.');
            }

            await fetchMovies();
        } catch (err) {
            setError(err.message);
        }
    };

    const watchTrailer = (title) => {
        window.open(
            `https://www.youtube.com/results?search_query=${encodeURIComponent(title + ' official trailer')}`,
            '_blank',
            'noopener,noreferrer'
        );
    };

    const filteredMovies = movies.filter((movie) => {
        return filter === 'All' || movie.status === filter;
    });

    const posterUrl = (path) => {
        return path
            ? `https://image.tmdb.org/t/p/w500${path}`
            : 'https://placehold.co/500x750/171717/ffffff?text=No+Poster';
    };

    return (
        <>
            <style>{`
                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    background: #0b0b0f;
                }

                .watchlist-page {
                    min-height: 100vh;
                    padding: 35px 0.5rem 60px;
                    background:
                        radial-gradient(ellipse at top left, rgba(237,28,36,.13), transparent 38%),
                        #0b0b0f;
                    color: #fff;
                    font-family: Arial, sans-serif;
                }

                .watchlist-container {
                    width: 100%;
                    max-width: 1250px;
                    margin: auto;
                }

                .watchlist-header {
                    margin-bottom: 32px;
                }

                .watchlist-badge {
                    display: inline-block;
                    padding: 8px 14px;
                    border: 1px solid rgba(237,28,36,.4);
                    border-radius: 30px;
                    color: #ff6268;
                    background: rgba(237,28,36,.10);
                    font-size: 12px;
                    font-weight: bold;
                    letter-spacing: 1px;
                    margin-bottom: 17px;
                }

                .watchlist-header h1 {
                    font-size: clamp(32px, 5vw, 48px);
                    margin: 0 0 12px;
                    font-weight: 800;
                }

                .watchlist-header h1 span {
                    color: #ed1c24;
                }

                .watchlist-header p {
                    color: #a1a1aa;
                    line-height: 1.6;
                    margin: 0;
                }

                .watchlist-filters {
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                    margin-bottom: 28px;
                }

                .filter-btn {
                    padding: 10px 20px;
                    border: 1px solid #303039;
                    border-radius: 30px;
                    background: #17171e;
                    color: #b8b8c2;
                    cursor: pointer;
                    font-weight: 600;
                    transition: .2s;
                }

                .filter-btn:hover,
                .filter-btn.active {
                    background: #ed1c24;
                    border-color: #ed1c24;
                    color: white;
                }

                .movie-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
                    gap: 22px;
                }

                .movie-card {
                    overflow: hidden;
                    border: 1px solid #292932;
                    border-radius: 15px;
                    background: #17171e;
                    transition: transform .2s, border-color .2s;
                }

                .movie-card:hover {
                    transform: translateY(-5px);
                    border-color: #ed1c24;
                }

                .movie-poster {
                    width: 100%;
                    height: 270px;
                    object-fit: cover;
                    display: block;
                    background: #222;
                }

                .movie-info {
                    padding: 15px;
                }

                .movie-info h3 {
                    font-size: 16px;
                    margin: 0 0 14px;
                    line-height: 1.4;
                    min-height: 44px;
                }

                .movie-status {
                    width: 100%;
                    padding: 9px;
                    margin-bottom: 12px;
                    border: 1px solid #383842;
                    border-radius: 8px;
                    background: #24242d;
                    color: white;
                    outline: none;
                }

                .movie-actions {
                    display: flex;
                    gap: 8px;
                }

                .movie-actions button {
                    flex: 1;
                    padding: 9px 5px;
                    border: none;
                    border-radius: 8px;
                    font-size: 12px;
                    font-weight: bold;
                    cursor: pointer;
                }

                .trailer-btn {
                    background: #ed1c24;
                    color: white;
                }

                .remove-btn {
                    background: #303039;
                    color: #ddd;
                }

                .trailer-btn:hover {
                    background: #c9151c;
                }

                .remove-btn:hover {
                    background: #494952;
                }

                .review-section {
                    margin-top: 16px;
                    padding-top: 14px;
                    border-top: 1px solid #303039;
                }

                .review-section h4 {
                    margin: 0 0 10px;
                    color: #fff;
                    font-size: 14px;
                }

                .review-textarea {
                    width: 100%;
                    min-height: 90px;
                    resize: vertical;
                    padding: 11px;
                    border: 1px solid #383842;
                    border-radius: 8px;
                    background: #24242d;
                    color: #fff;
                    font: inherit;
                    font-size: 13px;
                    line-height: 1.5;
                    outline: none;
                }

                .review-textarea:focus {
                    border-color: #ed1c24;
                }

                .review-textarea::placeholder {
                    color: #888894;
                }

                .review-btn {
                    width: 100%;
                    margin-top: 9px;
                    padding: 10px;
                    border: none;
                    border-radius: 8px;
                    background: #ed1c24;
                    color: white;
                    font-size: 13px;
                    font-weight: bold;
                    cursor: pointer;
                }

                .review-btn:hover {
                    background: #c9151c;
                }

                .review-btn:disabled {
                    opacity: .6;
                    cursor: not-allowed;
                }

                .review-note {
                    margin: 8px 0 0;
                    color: #a1a1aa;
                    font-size: 12px;
                    line-height: 1.5;
                }

                .empty-state,
                .loading-state,
                .error-state {
                    padding: 65px 20px;
                    text-align: center;
                    border: 1px dashed #383842;
                    border-radius: 16px;
                    background: #14141a;
                }

                .empty-icon {
                    font-size: 48px;
                    margin-bottom: 15px;
                }

                .empty-state h2 {
                    margin: 0 0 10px;
                }

                .empty-state p,
                .loading-state {
                    color: #a1a1aa;
                }

                .discover-btn {
                    display: inline-block;
                    margin-top: 15px;
                    padding: 12px 22px;
                    border-radius: 8px;
                    background: #ed1c24;
                    color: white;
                    text-decoration: none;
                    font-weight: bold;
                }

                .error-state {
                    color: #ff777d;
                    margin-bottom: 20px;
                }

                @media (max-width: 480px) {
                    .watchlist-page {
                        padding-top: 25px;
                    }

                    .movie-grid {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        gap: 12px;
                    }

                    .movie-poster {
                        height: 210px;
                    }

                    .movie-info {
                        padding: 10px;
                    }

                    .movie-info h3 {
                        font-size: 14px;
                    }

                    .movie-actions {
                        flex-direction: column;
                    }
                }
            `}</style>

            <Navbar />

            <div className="watchlist-page">
                <main className="watchlist-container">
                    <header className="watchlist-header">
                        <div className="watchlist-badge">
                            PERSONAL COLLECTION
                        </div>

                        <h1>
                            My <span>Watchlist.</span>
                        </h1>

                        <p>
                            Keep track of the movies you want to watch
                            and the ones you've already enjoyed.
                        </p>
                    </header>

                    <div className="watchlist-filters">
                        {['All', 'Want to Watch', 'Watched'].map((item) => (
                            <button
                                key={item}
                                className={`filter-btn ${filter === item ? 'active' : ''}`}
                                onClick={() => setFilter(item)}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    {error && (
                        <div className="error-state">{error}</div>
                    )}

                    {loading ? (
                        <div className="loading-state">
                            Loading your watchlist...
                        </div>
                    ) : filteredMovies.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">MOVIE</div>
                            <h2>Your watchlist is empty</h2>
                            <p>
                                Discover movies and add your favorites
                                to your personal collection.
                            </p>
                            <a href="/discover" className="discover-btn">
                                Discover Movies
                            </a>
                        </div>
                    ) : (
                        <div className="movie-grid">
                            {filteredMovies.map((movie) => (
                                <article className="movie-card" key={movie.id}>
                                    <img
                                        className="movie-poster"
                                        src={posterUrl(movie.poster_path)}
                                        alt={movie.movie_title}
                                    />

                                    <div className="movie-info">
                                        <h3>{movie.movie_title}</h3>

                                        <select
                                            className="movie-status"
                                            value={movie.status}
                                            onChange={(e) =>
                                                updateStatus(movie.id, e.target.value)
                                            }
                                        >
                                            <option value="Want to Watch">
                                                Want to Watch
                                            </option>
                                            <option value="Watched">
                                                Watched
                                            </option>
                                        </select>

                                        <div className="movie-actions">
                                            <button
                                                className="trailer-btn"
                                                onClick={() => watchTrailer(movie.movie_title)}
                                            >
                                                Trailer
                                            </button>

                                            <button
                                                className="remove-btn"
                                                onClick={() => removeMovie(movie.id)}
                                            >
                                                Remove
                                            </button>
                                        </div>

                                        <div className="review-section">
                                            <h4>My Review</h4>

                                            {movie.status === 'Watched' ? (
                                                <>
                                                    <textarea
                                                        className="review-textarea"
                                                        placeholder="Write your thoughts about this movie..."
                                                        value={
                                                            reviewDrafts[movie.id] ??
                                                            movie.review ??
                                                            ''
                                                        }
                                                        onChange={(e) =>
                                                            setReviewDrafts((previous) => ({
                                                                ...previous,
                                                                [movie.id]: e.target.value,
                                                            }))
                                                        }
                                                    />

                                                    <button
                                                        className="review-btn"
                                                        onClick={() => saveReview(movie)}
                                                        disabled={!!savingReviews[movie.id]}
                                                    >
                                                        {savingReviews[movie.id]
                                                            ? 'Saving...'
                                                            : movie.review
                                                              ? 'Update Review'
                                                              : 'Save Review'}
                                                    </button>
                                                </>
                                            ) : (
                                                <p className="review-note">
                                                    Mark this movie as Watched to add a review.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}