@extends('layouts.movie')

@section('title', 'My Watchlist - Movie Explorer')

@section('styles')

<style>

    .watchlist-page {
        min-height: 75vh;
        padding-top: 60px;
        padding-bottom: 80px;
    }


    /* =========================================
       HEADER
    ========================================= */

    .watchlist-header {
        margin-bottom: 40px;
    }


    .watchlist-badge {
        display: inline-block;

        padding: 7px 14px;

        border: 1px solid
            rgba(237, 28, 36, 0.4);

        border-radius: 20px;

        color: #ed1c24;

        font-size: 12px;

        font-weight: bold;

        letter-spacing: 1px;

        text-transform: uppercase;

        margin-bottom: 15px;
    }


    .watchlist-header h1 {
        font-size: 48px;

        margin-bottom: 12px;
    }


    .watchlist-header h1 span {
        color: #ed1c24;
    }


    .watchlist-header p {
        color: #888;

        line-height: 1.7;

        max-width: 650px;
    }


    /* =========================================
       FILTER BUTTONS
    ========================================= */

    .watchlist-filters {
        display: flex;

        gap: 10px;

        margin-bottom: 30px;

        flex-wrap: wrap;
    }


    .filter-button {
        padding: 10px 18px;

        background: #151519;

        border: 1px solid #33333a;

        border-radius: 5px;

        color: #aaa;

        cursor: pointer;

        font-size: 13px;

        font-weight: bold;
    }


    .filter-button:hover {
        border-color: #ed1c24;

        color: #ed1c24;
    }


    .filter-button.active {
        background: #ed1c24;

        border-color: #ed1c24;

        color: white;
    }


    /* =========================================
       MOVIE GRID
    ========================================= */

    .watchlist-grid {
        display: grid;

        grid-template-columns:
            repeat(auto-fill, minmax(180px, 1fr));

        gap: 22px;
    }


    .watchlist-card {
        background: #151519;

        border: 1px solid #27272c;

        border-radius: 8px;

        overflow: hidden;

        transition: 0.25s;
    }


    .watchlist-card:hover {
        transform: translateY(-5px);

        border-color:
            rgba(237, 28, 36, 0.5);

        box-shadow:
            0 15px 35px
            rgba(0, 0, 0, 0.35);
    }


    .watchlist-poster {
        width: 100%;

        height: 270px;

        object-fit: cover;

        display: block;

        background: #0d0d0f;
    }


    .watchlist-info {
        padding: 15px;
    }


    .watchlist-title {
        color: white;

        font-size: 16px;

        line-height: 1.4;

        margin-bottom: 12px;

        min-height: 45px;
    }


    /* =========================================
       STATUS
    ========================================= */

    .status-select {
        width: 100%;

        padding: 9px;

        background: #222226;

        border: 1px solid #33333a;

        color: white;

        border-radius: 5px;

        margin-bottom: 10px;

        outline: none;

        cursor: pointer;
    }


    .status-select:focus {
        border-color: #ed1c24;
    }


    /* =========================================
       BUTTONS
    ========================================= */

    .watchlist-buttons {
        display: flex;

        gap: 7px;
    }


    .watchlist-button {
        flex: 1;

        padding: 9px 5px;

        border-radius: 5px;

        border: 1px solid #33333a;

        background: #222226;

        color: white;

        font-size: 11px;

        font-weight: bold;

        cursor: pointer;
    }


    .watchlist-button:hover {
        border-color: #ed1c24;

        color: #ed1c24;
    }


    .delete-button:hover {
        background: #ed1c24;

        border-color: #ed1c24;

        color: white;
    }


    /* =========================================
       EMPTY STATE
    ========================================= */

    .empty-watchlist {
        text-align: center;

        padding: 80px 20px;

        background: #111114;

        border: 1px solid #242428;

        border-radius: 10px;
    }


    .empty-icon {
        font-size: 55px;

        margin-bottom: 20px;
    }


    .empty-watchlist h2 {
        margin-bottom: 10px;
    }


    .empty-watchlist p {
        color: #777;

        margin-bottom: 25px;
    }


    .discover-button {
        display: inline-block;

        padding: 13px 22px;

        background: #ed1c24;

        color: white;

        text-decoration: none;

        border-radius: 5px;

        font-weight: bold;

        font-size: 14px;
    }


    .discover-button:hover {
        background: #c9151c;
    }


    /* =========================================
       LOADING
    ========================================= */

    .loading-watchlist {
        text-align: center;

        padding: 60px;

        color: #888;

        background: #111114;

        border: 1px solid #242428;

        border-radius: 10px;
    }


    .error-watchlist {
        text-align: center;

        padding: 30px;

        color: #ff6b6b;

        background:
            rgba(237, 28, 36, 0.08);

        border: 1px solid
            rgba(237, 28, 36, 0.3);

        border-radius: 8px;
    }


    /* =========================================
       MOBILE
    ========================================= */

    @media (max-width: 600px) {

        .watchlist-page {
            padding-top: 40px;
        }


        .watchlist-header h1 {
            font-size: 38px;
        }


        .watchlist-grid {
            grid-template-columns:
                repeat(2, 1fr);

            gap: 12px;
        }


        .watchlist-poster {
            height: 230px;
        }


        .watchlist-info {
            padding: 10px;
        }

    }

</style>

@endsection


@section('content')

<div class="page-container watchlist-page">


    <!-- =========================================
         HEADER
    ========================================= -->

    <div class="watchlist-header">

        <div class="watchlist-badge">
            ❤️ Personal Collection
        </div>


        <h1>
            My <span>Watchlist.</span>
        </h1>


        <p>
            Keep track of movies you want to watch
            and movies you have already seen.
        </p>

    </div>


    <!-- =========================================
         FILTERS
    ========================================= -->

    <div class="watchlist-filters">

        <button
            class="filter-button active"
            onclick="filterMovies('all', this)"
        >
            All
        </button>


        <button
            class="filter-button"
            onclick="filterMovies('Want to Watch', this)"
        >
            Want to Watch
        </button>


        <button
            class="filter-button"
            onclick="filterMovies('Watched', this)"
        >
            Watched
        </button>

    </div>


    <!-- =========================================
         MOVIES
    ========================================= -->

    <div
        id="watchlistContainer"
        class="watchlist-grid"
    >

        <div class="loading-watchlist">

            ❤️ Loading your watchlist...

        </div>

    </div>

</div>

@endsection


@section('scripts')

<script>

const IMAGE_URL =
    'https://image.tmdb.org/t/p/w500';


let watchlistMovies = [];

let currentFilter = 'all';


/*
|--------------------------------------------------------------------------
| LOAD WATCHLIST
|--------------------------------------------------------------------------
*/

async function loadWatchlist()
{
    const container =
        document.getElementById(
            'watchlistContainer'
        );


    try {

        const response =
            await fetch(
                '/watchlist/data',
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


        if (!response.ok) {

            throw new Error(
                data.message ||
                'Unable to load watchlist.'
            );

        }


        watchlistMovies =
            data || [];


        displayWatchlist();

    }
    catch (error) {

        console.error(error);


        container.innerHTML = `

            <div class="error-watchlist">

                Unable to load your watchlist.

                <br><br>

                Please refresh the page
                and try again.

            </div>

        `;

    }

}


/*
|--------------------------------------------------------------------------
| DISPLAY WATCHLIST
|--------------------------------------------------------------------------
*/

function displayWatchlist()
{

    const container =
        document.getElementById(
            'watchlistContainer'
        );


    let movies =
        watchlistMovies;


    /*
    |--------------------------------------------------------------------------
    | FILTER
    |--------------------------------------------------------------------------
    */

    if (currentFilter !== 'all') {

        movies =
            movies.filter(
                movie =>
                    movie.status ===
                    currentFilter
            );

    }


    /*
    |--------------------------------------------------------------------------
    | EMPTY
    |--------------------------------------------------------------------------
    */

    if (
        !movies ||
        movies.length === 0
    ) {

        container.innerHTML = `

            <div class="empty-watchlist">

                <div class="empty-icon">
                    🎬
                </div>

                <h2>
                    Your Watchlist is Empty
                </h2>

                <p>
                    Find a movie you want to watch
                    and add it to your collection.
                </p>

                <a
                    href="/discover"
                    class="discover-button"
                >
                    🔎 Discover Movies
                </a>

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


            return `

                <article
                    class="watchlist-card"
                >

                    <img
                        src="${poster}"
                        class="watchlist-poster"
                        alt="${escapeHtml(movie.movie_title)}"
                        onerror="this.src='https://via.placeholder.com/500x750?text=No+Poster'"
                    >


                    <div class="watchlist-info">

                        <h3
                            class="watchlist-title"
                        >
                            ${escapeHtml(
                                movie.movie_title
                            )}
                        </h3>


                        <select
                            class="status-select"
                            onchange="
                                updateStatus(
                                    ${movie.id},
                                    this.value
                                )
                            "
                        >

                            <option
                                value="Want to Watch"
                                ${movie.status === 'Want to Watch'
                                    ? 'selected'
                                    : ''}
                            >
                                Want to Watch
                            </option>


                            <option
                                value="Watched"
                                ${movie.status === 'Watched'
                                    ? 'selected'
                                    : ''}
                            >
                                Watched
                            </option>

                        </select>


                        <div
                            class="watchlist-buttons"
                        >

                            <button
                                class="watchlist-button"
                                onclick="
                                    watchTrailer(
                                        '${escapeForJs(movie.movie_title)}'
                                    )
                                "
                            >
                                Trailer
                            </button>


                            <button
                                class="watchlist-button delete-button"
                                onclick="
                                    removeMovie(
                                        ${movie.id}
                                    )
                                "
                            >
                                Remove
                            </button>

                        </div>

                    </div>

                </article>

            `;

        }).join('');

}


/*
|--------------------------------------------------------------------------
| FILTER
|--------------------------------------------------------------------------
*/

function filterMovies(
    filter,
    button
)
{

    currentFilter =
        filter;


    document
        .querySelectorAll(
            '.filter-button'
        )
        .forEach(
            btn =>
                btn.classList.remove(
                    'active'
                )
        );


    button.classList.add(
        'active'
    );


    displayWatchlist();

}


/*
|--------------------------------------------------------------------------
| UPDATE STATUS
|--------------------------------------------------------------------------
*/

async function updateStatus(
    id,
    status
)
{

    try {

        const response =
            await fetch(
                `/watchlist/${id}`,
                {

                    method: 'PUT',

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
                            status: status
                        })

                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.message ||
                'Unable to update movie.'
            );

        }


        const movie =
            watchlistMovies.find(
                item =>
                    item.id === id
            );


        if (movie) {

            movie.status =
                status;

        }


        displayWatchlist();

    }
    catch (error) {

        console.error(error);

        alert(
            'Unable to update movie.'
        );

    }

}


/*
|--------------------------------------------------------------------------
| REMOVE MOVIE
|--------------------------------------------------------------------------
*/

async function removeMovie(id)
{

    if (
        !confirm(
            'Remove this movie from your watchlist?'
        )
    ) {

        return;

    }


    try {

        const response =
            await fetch(
                `/watchlist/${id}`,
                {

                    method: 'DELETE',

                    headers: {

                        'Accept':
                            'application/json',

                        'X-CSRF-TOKEN':
                            '{{ csrf_token() }}'

                    }

                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.message ||
                'Unable to remove movie.'
            );

        }


        watchlistMovies =
            watchlistMovies.filter(
                movie =>
                    movie.id !== id
            );


        displayWatchlist();


    }
    catch (error) {

        console.error(error);

        alert(
            'Unable to remove movie.'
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

loadWatchlist();

</script>

@endsection