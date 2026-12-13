@extends('layouts.movie')

@section('title', 'Top Rated Movies - Movie Explorer')

@section('styles')
<style>

    .category-page {
        min-height: 75vh;
        padding-top: 60px;
        padding-bottom: 80px;
    }

    .category-header {
        margin-bottom: 40px;
    }

    .category-badge {
        display: inline-block;

        padding: 7px 14px;

        border: 1px solid rgba(237, 28, 36, 0.4);

        border-radius: 20px;

        color: #ed1c24;

        font-size: 12px;

        font-weight: bold;

        letter-spacing: 1px;

        text-transform: uppercase;

        margin-bottom: 15px;
    }

    .category-header h1 {
        font-size: 48px;

        margin-bottom: 12px;
    }

    .category-header h1 span {
        color: #ed1c24;
    }

    .category-header p {
        color: #888;

        line-height: 1.7;

        max-width: 650px;
    }

    .movie-grid {
        display: grid;

        grid-template-columns:
            repeat(auto-fill, minmax(180px, 1fr));

        gap: 22px;
    }

    .movie-card {
        background: #151519;

        border: 1px solid #27272c;

        border-radius: 8px;

        overflow: hidden;

        transition: 0.25s;
    }

    .movie-card:hover {
        transform: translateY(-5px);

        border-color:
            rgba(237, 28, 36, 0.5);

        box-shadow:
            0 15px 35px rgba(0, 0, 0, 0.35);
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
        color: white;

        font-size: 16px;

        line-height: 1.4;

        margin: 0 0 8px;

        display: -webkit-box;

        -webkit-line-clamp: 2;

        -webkit-box-orient: vertical;

        overflow: hidden;
    }

    .movie-date {
        color: #777;

        font-size: 13px;

        margin: 0 0 7px;
    }

    .movie-rating {
        color: #ed1c24;

        font-size: 14px;

        font-weight: bold;

        margin: 0 0 14px;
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

    .loading-message {
        padding: 60px 20px;

        text-align: center;

        color: #888;

        background: #111114;

        border: 1px solid #242428;

        border-radius: 10px;
    }

    .error-message {
        padding: 30px;

        text-align: center;

        color: #ff6b6b;

        background: rgba(237, 28, 36, 0.08);

        border: 1px solid rgba(237, 28, 36, 0.3);

        border-radius: 8px;
    }

    @media (max-width: 600px) {

        .category-page {
            padding-top: 40px;
        }

        .category-header h1 {
            font-size: 38px;
        }

        .movie-grid {
            grid-template-columns:
                repeat(2, 1fr);

            gap: 12px;
        }

        .movie-poster {
            height: 230px;
        }

        .movie-info {
            padding: 10px;
        }

    }

</style>
@endsection


@section('content')

<div class="page-container category-page">

    <!-- HEADER -->

    <div class="category-header">

        <div class="category-badge">
            ⭐ Highest Rated
        </div>

        <h1>
            Top Rated
            <span>Movies.</span>
        </h1>

        <p>
            Discover movies with the highest ratings
            and find highly recommended films to watch.
        </p>

    </div>


    <!-- MOVIES -->

    <div
        id="movieContainer"
        class="movie-grid"
    >

        <div class="loading-message">

            ⭐ Loading top rated movies...

        </div>

    </div>

</div>

@endsection


@section('scripts')

<script>

const IMAGE_URL =
    'https://image.tmdb.org/t/p/w500';


/*
|--------------------------------------------------------------------------
| LOAD TOP RATED MOVIES
|--------------------------------------------------------------------------
*/

async function loadTopRatedMovies()
{

    const container =
        document.getElementById(
            'movieContainer'
        );


    try {

        const response =
            await fetch(
                '/movies/top-rated',
                {
                    method: 'GET',

                    headers: {
                        'Accept':
                            'application/json'
                    }
                }
            );


        const data =
            await response.json();


        console.log(
            'Top Rated response:',
            data
        );


        if (!response.ok) {

            throw new Error(
                data.message ||
                'Unable to load top rated movies.'
            );

        }


        displayMovies(
            data.movies || []
        );


    }
    catch (error) {

        console.error(
            'Top Rated error:',
            error
        );


        container.innerHTML = `

            <div class="error-message">

                <strong>
                    Unable to load top rated movies.
                </strong>

                <br><br>

                ${escapeHtml(
                    error.message
                )}

                <br><br>

                Please refresh the page
                and try again.

            </div>

        `;

    }

}


/*
|--------------------------------------------------------------------------
| DISPLAY MOVIES
|--------------------------------------------------------------------------
*/

function displayMovies(movies)
{

    const container =
        document.getElementById(
            'movieContainer'
        );


    if (
        !movies ||
        movies.length === 0
    ) {

        container.innerHTML = `

            <div class="loading-message">

                No top rated movies found.

            </div>

        `;

        return;

    }


    container.innerHTML =
        movies.map(movie => {

            const poster =
                movie.poster_path

                    ? IMAGE_URL +
                      movie.poster_path

                    : 'https://via.placeholder.com/500x750?text=No+Poster';


            const title =
                movie.title ||
                movie.original_title ||
                'Unknown Movie';


            const rating =
                movie.vote_average !== undefined &&
                movie.vote_average !== null

                    ? Number(
                        movie.vote_average
                    ).toFixed(1)

                    : 'N/A';


            const releaseDate =
                movie.release_date ||
                'Release date unknown';


            return `

                <article class="movie-card">

                    <img
                        src="${poster}"
                        alt="${escapeHtml(title)}"
                        class="movie-poster"
                        onerror="
                            this.src='https://via.placeholder.com/500x750?text=No+Poster'
                        "
                    >


                    <div class="movie-info">

                        <h3 class="movie-title">
                            ${escapeHtml(title)}
                        </h3>


                        <p class="movie-date">
                            ${escapeHtml(releaseDate)}
                        </p>


                        <p class="movie-rating">
                            ★ ${rating}
                        </p>


                        <div class="movie-actions">

                            <button
                                class="small-button"
                                onclick="
                                    addToWatchlist(
                                        ${Number(movie.id)},
                                        '${escapeForJs(title)}',
                                        '${escapeForJs(
                                            movie.poster_path || ''
                                        )}'
                                    )
                                "
                            >
                                + Watchlist
                            </button>


                            <button
                                class="small-button"
                                onclick="
                                    watchTrailer(
                                        '${escapeForJs(title)}'
                                    )
                                "
                            >
                                Trailer
                            </button>

                        </div>

                    </div>

                </article>

            `;

        }).join('');

}


/*
|--------------------------------------------------------------------------
| ADD TO WATCHLIST
|--------------------------------------------------------------------------
*/

async function addToWatchlist(
    movieId,
    title,
    posterPath
)
{

    try {

        const response =
            await fetch(
                '/watchlist',
                {

                    method: 'POST',

                    headers: {

                        'Content-Type':
                            'application/json',

                        'Accept':
                            'application/json',

                        'X-CSRF-TOKEN':
                            '{{ csrf_token() }}'

                    },

                    body:
                        JSON.stringify({

                            movie_id:
                                movieId,

                            movie_title:
                                title,

                            poster_path:
                                posterPath

                        })

                }
            );


        const data =
            await response.json();


        if (
            response.status === 401
        ) {

            alert(
                'Please login first to use your watchlist.'
            );

            window.location.href =
                '/login';

            return;

        }


        if (!response.ok) {

            alert(
                data.message ||
                'Unable to add movie.'
            );

            return;

        }


        alert(
            'Movie added to your watchlist!'
        );

    }
    catch (error) {

        console.error(error);

        alert(
            'Something went wrong.'
        );

    }

}


/*
|--------------------------------------------------------------------------
| TRAILER
|--------------------------------------------------------------------------
*/

function watchTrailer(title)
{

    const search =
        encodeURIComponent(
            title +
            ' official trailer'
        );


    window.open(

        'https://www.youtube.com/results?search_query=' +
        search,

        '_blank'

    );

}


/*
|--------------------------------------------------------------------------
| HTML ESCAPE
|--------------------------------------------------------------------------
*/

function escapeHtml(text)
{

    const div =
        document.createElement(
            'div'
        );


    div.textContent =
        text || '';


    return div.innerHTML;

}


/*
|--------------------------------------------------------------------------
| JAVASCRIPT ESCAPE
|--------------------------------------------------------------------------
*/

function escapeForJs(text)
{

    return String(text || '')

        .replace(
            /\\/g,
            '\\\\'
        )

        .replace(
            /'/g,
            "\\'"
        )

        .replace(
            /\n/g,
            '\\n'
        )

        .replace(
            /\r/g,
            '\\r'
        );

}


/*
|--------------------------------------------------------------------------
| START
|--------------------------------------------------------------------------
*/

loadTopRatedMovies();

</script>

@endsection