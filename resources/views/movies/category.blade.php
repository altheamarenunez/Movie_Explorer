@extends('layouts.movie')

@section('title', $title . ' - Movie Explorer')

@section('styles')

<style>
    .page-hero {
        padding: 100px 6% 60px;
        background:
            radial-gradient(
                circle at 80% 30%,
                rgba(237, 28, 36, 0.22),
                transparent 40%
            ),
            #08080b;
    }

    .page-label {
        color: #ed1c24;
        letter-spacing: 4px;
        font-size: 13px;
        font-weight: bold;
        margin-bottom: 18px;
    }

    .page-title {
        font-size: clamp(45px, 6vw, 75px);
        line-height: 1;
        margin-bottom: 20px;
    }

    .page-title span {
        color: #ed1c24;
    }

    .page-description {
        color: #aaaab2;
        font-size: 17px;
        line-height: 1.7;
        max-width: 700px;
    }

    .movie-section {
        padding: 70px 6%;
        background: #0d0d11;
        min-height: 500px;
    }

    .movie-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 22px;
    }

    .movie-card {
        background: #15151a;
        border: 1px solid #29292f;
        border-radius: 12px;
        overflow: hidden;
        transition: .25s;
        cursor: pointer;
    }

    .movie-card:hover {
        transform: translateY(-7px);
        border-color: #ed1c24;
        box-shadow: 0 15px 35px rgba(0,0,0,.4);
    }

    .poster {
        height: 330px;
        background: #1c1c21;
        position: relative;
        overflow: hidden;
    }

    .poster img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: .3s;
    }

    .movie-card:hover .poster img {
        transform: scale(1.05);
    }

    .poster-placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #666;
    }

    .movie-info {
        padding: 15px;
    }

    .movie-title {
        font-weight: bold;
        font-size: 16px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        margin-bottom: 10px;
    }

    .movie-meta {
        display: flex;
        justify-content: space-between;
        color: #85858e;
        font-size: 13px;
    }

    .rating {
        color: #f5c518;
    }

    .click-movie {
        color: #ed1c24;
        font-size: 12px;
        font-weight: bold;
        margin-top: 10px;
    }

    .loading {
        grid-column: 1 / -1;
        padding: 60px;
        text-align: center;
        color: #888;
    }

    .error {
        grid-column: 1 / -1;
        padding: 30px;
        background: #281012;
        border: 1px solid #6e2228;
        border-radius: 10px;
        color: #ff858c;
    }

    @media(max-width: 1100px) {
        .movie-grid {
            grid-template-columns: repeat(4, 1fr);
        }
    }

    @media(max-width: 800px) {
        .movie-grid {
            grid-template-columns: repeat(3, 1fr);
        }

        .poster {
            height: 280px;
        }
    }

    @media(max-width: 600px) {
        .movie-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
        }

        .poster {
            height: 250px;
        }

        .page-hero {
            padding: 70px 5% 50px;
        }

        .movie-section {
            padding: 50px 5%;
        }
    }
</style>

@endsection


@section('content')

<section class="page-hero">

    <div class="container">

        <div class="page-label">
            MOVIE COLLECTION
        </div>

        <h1 class="page-title">
            {{ $title }}
        </h1>

        <p class="page-description">
            {{ $description }}
        </p>

    </div>

</section>


<section class="movie-section">

    <div class="container">

        <div
            id="movieGrid"
            class="movie-grid"
        >

            <div class="loading">
                Loading movies...
            </div>

        </div>

    </div>

</section>

@endsection


@section('scripts')

<script>

const IMAGE_URL =
    'https://image.tmdb.org/t/p/w500';


function escapeHtml(text) {

    const div = document.createElement('div');

    div.textContent = text || '';

    return div.innerHTML;
}


function movieCard(movie) {

    const title =
        movie.title ||
        movie.original_title ||
        'Untitled';


    const poster =
        movie.poster_path
            ? IMAGE_URL + movie.poster_path
            : null;


    const rating =
        movie.vote_average
            ? Number(movie.vote_average).toFixed(1)
            : 'N/A';


    const year =
        movie.release_date
            ? movie.release_date.substring(0, 4)
            : 'Unknown';


    return `

        <article
            class="movie-card"
            onclick='openMovie(${JSON.stringify(movie).replace(/'/g, "&#39;")})'
        >

            <div class="poster">

                ${
                    poster

                    ? `
                        <img
                            src="${poster}"
                            alt="${escapeHtml(title)}"
                            loading="lazy"
                        >
                    `

                    : `
                        <div class="poster-placeholder">
                            No Poster
                        </div>
                    `
                }

            </div>


            <div class="movie-info">

                <div
                    class="movie-title"
                    title="${escapeHtml(title)}"
                >
                    ${escapeHtml(title)}
                </div>


                <div class="movie-meta">

                    <span>
                        ${year}
                    </span>

                    <span class="rating">
                        ★ ${rating}
                    </span>

                </div>


                <div class="click-movie">
                    Click to view →
                </div>

            </div>

        </article>

    `;
}


function openMovie(movie) {

    const title =
        movie.title ||
        movie.original_title ||
        'Untitled';


    const poster =
        movie.poster_path
            ? IMAGE_URL + movie.poster_path
            : '';


    const rating =
        movie.vote_average
            ? Number(movie.vote_average).toFixed(1)
            : 'N/A';


    alert(
        title +
        '\n\nRating: ★ ' +
        rating +
        '\n\n' +
        (
            movie.overview ||
            'No description available.'
        )
    );

}


async function loadMovies() {

    const grid =
        document.getElementById('movieGrid');


    try {

        const response =
            await fetch(
                @json($endpoint)
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.message ||
                'Unable to load movies.'
            );

        }


        if (
            !data.movies ||
            data.movies.length === 0
        ) {

            grid.innerHTML = `

                <div class="error">
                    No movies found.
                </div>

            `;

            return;

        }


        grid.innerHTML =
            data.movies
                .slice(0, 20)
                .map(movieCard)
                .join('');


    } catch (error) {

        console.error(error);


        grid.innerHTML = `

            <div class="error">

                Unable to load movies.

                <br>

                Please try again later.

            </div>

        `;

    }

}


loadMovies();

</script>

@endsection