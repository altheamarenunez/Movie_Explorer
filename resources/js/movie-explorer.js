document.addEventListener('DOMContentLoaded', () => {

    const movieGrid = document.getElementById('movie-grid');
    const movieMessage = document.getElementById('movie-message');
    const searchForm = document.getElementById('movie-search-form');
    const searchInput = document.getElementById('movie-search');
    const pageTitle = document.getElementById('movie-page-title');
    const detailModal = document.getElementById('movie-modal');

    if (!movieGrid) {
        return;
    }

    const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';

    /*
    |--------------------------------------------------------------------------
    | LOAD MOVIES
    |--------------------------------------------------------------------------
    */

    async function loadMovies(url, title = 'Popular Movies') {

        movieGrid.innerHTML = `
            <div class="movie-loading">
                <div class="loading-spinner"></div>
                <p>Loading movies...</p>
            </div>
        `;

        if (movieMessage) {
            movieMessage.textContent = '';
        }

        if (pageTitle) {
            pageTitle.textContent = title;
        }

        try {

            const response = await fetch(url, {
                headers: {
                    'Accept': 'application/json'
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Unable to load movies.'
                );
            }

            const movies = data.movies || [];

            displayMovies(movies);

        } catch (error) {

            movieGrid.innerHTML = `
                <div class="movie-error">
                    <div class="error-icon">⚠️</div>

                    <h3>
                        Unable to load movies
                    </h3>

                    <p>
                        ${escapeHTML(error.message)}
                    </p>

                    <button
                        class="primary-button"
                        onclick="window.location.reload()">
                        Try Again
                    </button>
                </div>
            `;

        }

    }


    /*
    |--------------------------------------------------------------------------
    | DISPLAY MOVIES
    |--------------------------------------------------------------------------
    */

    function displayMovies(movies) {

        if (!movies.length) {

            movieGrid.innerHTML = `
                <div class="movie-empty">
                    <div class="empty-icon">🎬</div>

                    <h3>
                        No movies found
                    </h3>

                    <p>
                        Try searching for another movie.
                    </p>
                </div>
            `;

            return;
        }

        movieGrid.innerHTML = movies.map(movie => {

            const poster = movie.poster_path
                ? `${IMAGE_URL}${movie.poster_path}`
                : 'https://via.placeholder.com/500x750?text=No+Poster';

            const rating = movie.vote_average
                ? Number(movie.vote_average).toFixed(1)
                : 'N/A';

            const releaseDate = movie.release_date
                ? movie.release_date.substring(0, 4)
                : 'Unknown';

            const overview = movie.overview
                ? movie.overview
                : 'No description available.';

            return `
                <article class="movie-card">

                    <div class="movie-poster-wrapper">

                        <img
                            src="${poster}"
                            alt="${escapeHTML(movie.title || 'Movie')}"
                            class="movie-poster"
                            loading="lazy"
                        >

                        <div class="movie-rating">
                            ⭐ ${rating}
                        </div>

                    </div>


                    <div class="movie-card-content">

                        <p class="movie-year">
                            ${releaseDate}
                        </p>

                        <h3>
                            ${escapeHTML(movie.title || 'Untitled')}
                        </h3>

                        <p class="movie-description">
                            ${escapeHTML(
                                overview.length > 100
                                    ? overview.substring(0, 100) + '...'
                                    : overview
                            )}
                        </p>

                        <div class="movie-card-actions">

                            <button
                                class="details-button"
                                data-movie='${JSON.stringify(movie).replace(/'/g, '&#39;')}'>
                                View Details
                            </button>

                            <button
                                class="save-button"
                                data-id="${movie.id}"
                                data-title="${escapeHTML(movie.title || '')}">
                                ❤️
                            </button>

                        </div>

                    </div>

                </article>
            `;

        }).join('');

        attachMovieEvents();
    }


    /*
    |--------------------------------------------------------------------------
    | MOVIE BUTTON EVENTS
    |--------------------------------------------------------------------------
    */

    function attachMovieEvents() {

        document
            .querySelectorAll('.details-button')
            .forEach(button => {

                button.addEventListener('click', () => {

                    try {

                        const movie = JSON.parse(
                            button.dataset.movie
                                .replace(/&#39;/g, "'")
                        );

                        showMovieDetails(movie);

                    } catch (error) {

                        console.error(
                            'Unable to open movie details.',
                            error
                        );

                    }

                });

            });


        document
            .querySelectorAll('.save-button')
            .forEach(button => {

                button.addEventListener('click', () => {

                    const movieId = button.dataset.id;
                    const movieTitle = button.dataset.title;

                    addToWatchlist(
                        movieId,
                        movieTitle,
                        button
                    );

                });

            });

    }


    /*
    |--------------------------------------------------------------------------
    | MOVIE DETAILS MODAL
    |--------------------------------------------------------------------------
    */

    function showMovieDetails(movie) {

        if (!detailModal) {
            return;
        }

        const poster = movie.poster_path
            ? `${IMAGE_URL}${movie.poster_path}`
            : 'https://via.placeholder.com/500x750?text=No+Poster';

        const rating = movie.vote_average
            ? Number(movie.vote_average).toFixed(1)
            : 'N/A';

        const releaseDate = movie.release_date
            ? movie.release_date
            : 'Unknown';

        document.getElementById('modal-poster').src = poster;

        document.getElementById('modal-title').textContent =
            movie.title || 'Untitled';

        document.getElementById('modal-rating').textContent =
            `⭐ ${rating}`;

        document.getElementById('modal-date').textContent =
            releaseDate;

        document.getElementById('modal-description').textContent =
            movie.overview || 'No description available.';

        const saveButton =
            document.getElementById('modal-save');

        if (saveButton) {

            saveButton.onclick = () => {

                addToWatchlist(
                    movie.id,
                    movie.title,
                    saveButton
                );

            };

        }

        detailModal.classList.add('show');

        document.body.classList.add('modal-open');
    }


    /*
    |--------------------------------------------------------------------------
    | CLOSE MODAL
    |--------------------------------------------------------------------------
    */

    document
        .querySelectorAll('[data-close-modal]')
        .forEach(button => {

            button.addEventListener('click', () => {

                detailModal.classList.remove('show');

                document.body.classList.remove(
                    'modal-open'
                );

            });

        });


    /*
    |--------------------------------------------------------------------------
    | ADD TO WATCHLIST
    |--------------------------------------------------------------------------
    */

    async function addToWatchlist(
        movieId,
        movieTitle,
        button
    ) {

        const originalText = button.innerHTML;

        button.disabled = true;

        button.innerHTML = 'Saving...';

        try {

            const token = document
                .querySelector('meta[name="csrf-token"]')
                ?.getAttribute('content');

            const response = await fetch('/watchlist', {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': token
                },

                body: JSON.stringify({

                    movie_id: movieId,

                    movie_title: movieTitle

                })

            });

            if (response.status === 401 ||
                response.redirected) {

                window.location.href = '/login';

                return;
            }

            const data = await response.json();

            if (!response.ok) {

                throw new Error(
                    data.message ||
                    'Unable to save movie.'
                );

            }

            button.innerHTML = '✓ Saved';

            button.classList.add('saved');

        } catch (error) {

            console.error(error);

            button.innerHTML = 'Login to Save';

            setTimeout(() => {

                button.innerHTML = originalText;

            }, 2000);

        } finally {

            button.disabled = false;

        }

    }


    /*
    |--------------------------------------------------------------------------
    | SEARCH
    |--------------------------------------------------------------------------
    */

    if (searchForm) {

        searchForm.addEventListener('submit', event => {

            event.preventDefault();

            const query =
                searchInput.value.trim();

            if (!query) {

                loadMovies(
                    '/movies',
                    'Popular Movies'
                );

                return;
            }

            loadMovies(
                `/movies/search?query=${encodeURIComponent(query)}`,
                `Search Results for "${query}"`
            );

        });

    }


    /*
    |--------------------------------------------------------------------------
    | CATEGORY BUTTONS
    |--------------------------------------------------------------------------
    */

    document
        .querySelectorAll('[data-movie-category]')
        .forEach(button => {

            button.addEventListener('click', () => {

                const category =
                    button.dataset.movieCategory;

                if (category === 'popular') {

                    loadMovies(
                        '/movies',
                        'Popular Movies'
                    );

                }

                if (category === 'now-playing') {

                    loadMovies(
                        '/movies/now-playing',
                        'Now Playing'
                    );

                }

                if (category === 'upcoming') {

                    loadMovies(
                        '/movies/upcoming',
                        'Upcoming Movies'
                    );

                }

                if (category === 'top-rated') {

                    loadMovies(
                        '/movies/top-rated',
                        'Top Rated Movies'
                    );

                }

                document
                    .querySelectorAll(
                        '[data-movie-category]'
                    )
                    .forEach(item => {

                        item.classList.remove('active');

                    });

                button.classList.add('active');

            });

        });


    /*
    |--------------------------------------------------------------------------
    | ESCAPE HTML
    |--------------------------------------------------------------------------
    */

    function escapeHTML(value) {

        const div = document.createElement('div');

        div.textContent = value ?? '';

        return div.innerHTML;

    }


    /*
    |--------------------------------------------------------------------------
    | INITIAL MOVIES
    |--------------------------------------------------------------------------
    */

    loadMovies(
        '/movies',
        'Popular Movies'
    );

});