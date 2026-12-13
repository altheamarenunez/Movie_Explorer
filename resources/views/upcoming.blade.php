@extends('layouts.movie')

@section('title', 'Upcoming Movies - Movie Explorer')

@section('content')

<div class="page-container">

    <div class="page-header">

        <h1>Upcoming Movies</h1>

        <p>
            Movies coming soon to theaters.
        </p>

    </div>

    <div id="movieContainer" class="movie-grid">

        <div class="loading">
            Loading upcoming movies...
        </div>

    </div>

</div>

@endsection

@section('scripts')

<script>

const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';

async function loadMovies() {

    const container = document.getElementById('movieContainer');

    try {

        const response = await fetch('/movies/upcoming');

        if (!response.ok) {
            throw new Error('Failed to load movies.');
        }

        const data = await response.json();

        displayMovies(data.movies || []);

    } catch (error) {

        container.innerHTML = `
            <div class="error-message">
                Unable to load upcoming movies.
                Please try again later.
            </div>
        `;

        console.error(error);
    }
}

function displayMovies(movies) {

    const container = document.getElementById('movieContainer');

    if (!movies.length) {

        container.innerHTML = `
            <div class="loading">
                No upcoming movies found.
            </div>
        `;

        return;
    }

    container.innerHTML = movies.map(movie => {

        const poster = movie.poster_path
            ? IMAGE_URL + movie.poster_path
            : 'https://via.placeholder.com/500x750?text=No+Poster';

        const rating = movie.vote_average
            ? movie.vote_average.toFixed(1)
            : 'N/A';

        return `
            <article class="movie-card">

                <img
                    src="${poster}"
                    alt="${escapeHtml(movie.title)}"
                    class="movie-poster"
                >

                <div class="movie-info">

                    <h3 class="movie-title">
                        ${escapeHtml(movie.title)}
                    </h3>

                    <p class="movie-date">
                        Release: ${movie.release_date || 'Unknown'}
                    </p>

                    <p class="movie-rating">
                        ★ ${rating}
                    </p>

                    <div class="movie-actions">

                        <button
                            class="small-button"
                            onclick="addToWatchlist(
                                ${movie.id},
                                '${escapeForJs(movie.title)}',
                                '${escapeForJs(movie.poster_path || '')}'
                            )"
                        >
                            + Watchlist
                        </button>

                        <button
                            class="small-button"
                            onclick="watchTrailer('${escapeForJs(movie.title)}')"
                        >
                            Trailer
                        </button>

                    </div>

                </div>

            </article>
        `;

    }).join('');
}

async function addToWatchlist(movieId, title, posterPath) {

    try {

        const response = await fetch('/watchlist', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': '{{ csrf_token() }}'
            },

            body: JSON.stringify({
                movie_id: movieId,
                movie_title: title,
                poster_path: posterPath
            })

        });

        const data = await response.json();

        if (!response.ok) {

            if (response.status === 401) {
                window.location.href = '/login';
                return;
            }

            alert(data.message || 'Unable to add movie.');

            return;
        }

        alert('Movie added to your watchlist!');

    } catch (error) {

        alert('Something went wrong.');

        console.error(error);
    }
}

function watchTrailer(title) {

    const search = encodeURIComponent(
        title + ' official trailer'
    );

    window.open(
        'https://www.youtube.com/results?search_query=' + search,
        '_blank'
    );
}

function escapeHtml(text) {

    const div = document.createElement('div');

    div.textContent = text || '';

    return div.innerHTML;
}

function escapeForJs(text) {

    return String(text || '')
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/\n/g, '\\n')
        .replace(/\r/g, '\\r');
}

loadMovies();

</script>

@endsection