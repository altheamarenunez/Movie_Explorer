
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
                    Accept: 'application/json',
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
            '_blank',
            'noopener,noreferrer'
        );
    };

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-[#08080b] font-[Arial,sans-serif] text-white">
                <header className="bg-[radial-gradient(circle_at_top_right,rgba(237,28,36,0.16),transparent_45%),#08080b] px-[5%] pb-[35px] pt-[45px] sm:pt-[65px]">
                    <span className="text-xs font-bold tracking-[2px] text-[#ed1c24]">
                        {selected.label}
                    </span>

                    <h1 className="my-[15px] text-[32px] font-bold sm:text-5xl">
                        {selected.title.split(' ').slice(0, -1).join(' ')}{' '}
                        <span className="text-[#ed1c24]">
                            {selected.title.split(' ').slice(-1)}
                        </span>
                    </h1>

                    <p className="leading-relaxed text-[#999]">
                        {selected.description}
                    </p>
                </header>

                <section className="px-[10px] pb-[45px] pt-5 sm:px-[5%] sm:pb-[65px] sm:pt-[25px]">
                    {loading && (
                        <div className="px-[15px] py-[60px] text-center text-[#aaa]">
                            Loading movies...
                        </div>
                    )}

                    {error && (
                        <div className="px-[15px] py-[60px] text-center text-[#ff6b6b]">
                            {error}
                        </div>
                    )}

                    {!loading && !error && movies.length === 0 && (
                        <div className="px-[15px] py-[60px] text-center text-[#aaa]">
                            No movies found.
                        </div>
                    )}

                    {!loading && !error && movies.length > 0 && (
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(180px,1fr))] sm:gap-[22px]">
                            {movies.map((movie) => (
                                <article
                                    className="overflow-hidden rounded-[10px] border border-[#29292f] bg-[#151519] transition duration-300 hover:-translate-y-[5px] hover:border-[#ed1c24]"
                                    key={movie.id}
                                >
                                    <img
                                        className="block aspect-[2/3] w-full bg-[#222] object-cover"
                                        src={
                                            movie.poster_path
                                                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                                : 'https://placehold.co/500x750/151519/ffffff?text=No+Poster'
                                        }
                                        alt={movie.title || 'Movie poster'}
                                    />

                                    <div className="p-2.5 sm:p-[14px]">
                                        <h3 className="mb-[9px] text-[15px] font-bold leading-[1.4]">
                                            {movie.title}
                                        </h3>

                                        <div className="text-xs text-[#999]">
                                            {movie.release_date || 'Release date unavailable'}
                                        </div>

                                        <div className="mt-[10px] text-[13px] text-[#ffc107]">
                                            ★ {Number(movie.vote_average || 0).toFixed(1)} / 10
                                        </div>

                                        <div className="mt-[15px] flex flex-col gap-2">
                                            <button
                                                className="w-full rounded-[5px] bg-[#ed1c24] p-[10px] text-xs font-bold text-white transition hover:opacity-80"
                                                onClick={() => addToWatchlist(movie)}
                                            >
                                                + Watchlist
                                            </button>

                                            <button
                                                className="w-full rounded-[5px] bg-[#29292f] p-[10px] text-xs font-bold text-white transition hover:opacity-80"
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
            </main>
        </>
    );
}
