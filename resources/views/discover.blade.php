@extends('layouts.movie')

@section('title', 'Popular - Movie Explorer')

@section('styles')
<style>
    .discover-page {
        min-height: 80vh;
    }

    .discover-hero {
        padding: 70px 0 40px;
    }

    .discover-badge {
        display: inline-block;
        padding: 7px 14px;
        border: 1px solid rgba(237, 28, 36, 0.4);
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

        box-shadow:
            0 0 0 2px rgba(237, 28, 36, 0.1);
    }

    .search-box button {
        padding: 16px 28px;

        background: #ed1c24;

        border: none;

        border-radius: 6px;

        color: white;

        font-weight: bold;

        cursor: pointer;

        transition: 0.2s;
    }

    .search-box button:hover {
        background: #c9151c;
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

    .loading-message {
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

        background: rgba(237, 28, 36, 0.08);

        border: 1px solid rgba(237, 28, 36, 0.3);

        border-radius: 8px;
    }

    .no-results {
        padding: 50px 20px;

        text-align: center;

        color: #888;

        background: #111114;

        border: 1px solid #242428;

        border-radius: 8px;
    }

    .no-results h3 {
        color: white;

        margin-bottom: 10px;
    }

    .movie-grid {
        display: grid;

        grid-template-columns:
            repeat(auto-fill, minmax(180px, 1fr));

        gap: 22px;
    }

    .movie-card {
        overflow: hidden;

        background: #151519;

        border: 1px solid #27272c;

        border-radius: 8px;

        transition: 0.25s;

        min-width: 0;
    }

    .movie-card:hover {
        transform: translateY(-5px);

        border-color: rgba(237, 28, 36, 0.5);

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

    @media (max-width: 600px) {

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

<div class="page-container discover-page">

    <!-- =========================
         DISCOVER HEADER
    ========================= -->

    <section class="discover-hero">

        <div class="discover-badge">
            🎬 Movie Search
        </div>

        <h1>
            Discover
            <span>Movies.</span>
        </h1>

        <p>
            Search for your favorite movies and discover
            something new to watch. Enter a movie title
            below to get started.
        </p>


        <!-- SEARCH -->

        <div class="search-box">

            <input
                type="text"
                id="searchInput"
                placeholder="Search for a movie..."
                autocomplete="off"
            >

            <button
                type="button"
                id="searchButton"
                onclick="searchMovies()"
            >
                🔎 Search
            </button>

        </div>

    </section>


    <!-- =========================
         RESULTS
    ========================= -->

    <section
        id="resultsSection"
        class="results-section"
        style="display: none;"
    >

        <div class="results-header">

            <h2>
                Search Results
            </h2>

            <p id="searchText"></p>

        </div>


        <div
            id="movieContainer"
            class="movie-grid"
        ></div>

    </section>


    <!-- =========================
         INITIAL MESSAGE
    ========================= -->

    <div
        id="initialMessage"
        class="loading-message"
    >
        🔎 Search for a movie above to get started.
    </div>

</div>

@endsection


@section('scripts')

<script>

const IMAGE_URL =
    'https://image.tmdb.org/t/p/w500';


/*
|--------------------------------------------------------------------------
| SEARCH MOVIES
|--------------------------------------------------------------------------
*/

async function searchMovies() {

    const input =
        document.getElementById('searchInput');

    const button =
        document.getElementById('searchButton');

    const resultsSection =
        document.getElementById('resultsSection');

    const initialMessage =
        document.getElementById('initialMessage');

    const movieContainer =
        document.getElementById('movieContainer');

    const searchText =
        document.getElementById('searchText');


    const query =
        input.value.trim();


    /*
    |--------------------------------------------------------------------------
    | EMPTY SEARCH
    |--------------------------------------------------------------------------
    */

    if (!query) {

        alert(
            'Please enter a movie title.'
        );

        input.focus();

        return;
    }


    /*
    |--------------------------------------------------------------------------
    | SHOW RESULTS AREA
    |--------------------------------------------------------------------------
    */

    resultsSection.style.display =
        'block';

    initialMessage.style.display =
        'none';


    searchText.textContent =
        'Searching for "' +
        query +
        '"...';


    movieContainer.innerHTML = `
        <div class="loading-message">
            🔎 Searching for movies...
        </div>
    `;


    button.disabled = true;

    button.textContent =
        'Searching...';


    try {

        /*
        |--------------------------------------------------------------------------
        | CALL LARAVEL BACKEND
        |--------------------------------------------------------------------------
        */

        const response =
            await fetch(
                '/movies/search?query=' +
                encodeURIComponent(query),
                {
                    method: 'GET',

                    headers: {
                        'Accept':
                            'application/json'
                    }
                }
            );


        /*
        |--------------------------------------------------------------------------
        | GET RESPONSE
        |--------------------------------------------------------------------------
        */

        const data =
            await response.json();


        console.log(
            'Search response:',
            data
        );


        /*
        |--------------------------------------------------------------------------
        | CHECK ERROR
        |--------------------------------------------------------------------------
        */

        if (!response.ok) {

            throw new Error(
                data.message ||
                'Unable to search for movies.'
            );
        }


        /*
        |--------------------------------------------------------------------------
        | DISPLAY RESULTS
        |--------------------------------------------------------------------------
        */

        searchText.textContent =
            'Results for "' +
            query +
            '"';


        displayMovies(
            data.movies || []
        );


    } catch (error) {

        console.error(
            'Search error:',
            error
        );


        movieContainer.innerHTML = `

            <div class="error-message">

                <strong>
                    Unable to search for movies.
                </strong>

                <br><br>

                ${escapeHtml(error.message)}

                <br><br>

                Please check your Laravel
                backend and TMDB connection.

            </div>

        `;

    } finally {

        button.disabled = false;

        button.textContent =
            '🔎 Search';
    }

}


/*
|--------------------------------------------------------------------------
| DISPLAY MOVIES
|--------------------------------------------------------------------------
*/

function displayMovies(movies) {

    const container =
        document.getElementById(
            'movieContainer'
        );


    /*
    |--------------------------------------------------------------------------
    | NO RESULTS
    |--------------------------------------------------------------------------
    */

    if (
        !movies ||
        movies.length === 0
    ) {

        container.innerHTML = `

            <div class="no-results">

                <h3>
                    No Movies Found
                </h3>

                <p>
                    Try searching for another movie title.
                </p>

            </div>

        `;

        return;
    }


    /*
    |--------------------------------------------------------------------------
    | MOVIE CARDS
    |--------------------------------------------------------------------------
    */

    container.innerHTML =
        movies.map(movie => {


            const poster =
                movie.poster_path

                    ? IMAGE_URL +
                      movie.poster_path

                    : 'https://via.placeholder.com/500x750?text=No+Poster';


            const rating =
                movie.vote_average !== undefined &&
                movie.vote_average !== null

                    ? Number(
                        movie.vote_average
                    ).toFixed(1)

                    : 'N/A';


            const title =
                movie.title ||
                movie.original_title ||
                'Unknown Movie';


            const releaseDate =
                movie.release_date ||
                'Release date unknown';


            return `

                <article class="movie-card">

                    <img
                        src="${poster}"
                        alt="${escapeHtml(title)}"
                        class="movie-poster"
                        onerror="this.src='https://via.placeholder.com/500x750?text=No+Poster'"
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
                                onclick="addToWatchlist(
                                    ${Number(movie.id)},
                                    '${escapeForJs(title)}',
                                    '${escapeForJs(movie.poster_path || '')}'
                                )"
                            >
                                + Watchlist
                            </button>


                            <button
                                class="small-button"
                                onclick="watchTrailer(
                                    '${escapeForJs(title)}'
                                )"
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
) {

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


    } catch (error) {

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

function watchTrailer(title) {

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

function escapeHtml(text) {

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

function escapeForJs(text) {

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
| ENTER KEY SEARCH
|--------------------------------------------------------------------------
*/

document
    .getElementById('searchInput')
    .addEventListener(
        'keydown',
        function(event) {

            if (
                event.key === 'Enter'
            ) {

                searchMovies();

            }

        }
    );

</script>

@endsection