<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Movie Explorer</title>

    @vite(['resources/css/app.css'])
</head>

<body>

    <!-- =========================
         NAVIGATION BAR
    ========================== -->

    <header class="navbar">

        <div class="nav-container">

            <a href="{{ url('/') }}" class="logo">
                <span class="logo-icon">🎬</span>
                Movie<span>Explorer</span>
            </a>

            <nav class="nav-links">

                <a href="{{ url('/') }}" class="active">
                    Home
                </a>

                <a href="{{ url('/discover') }}">
                    Discover
                </a>

                <a href="{{ route('movies.now-playing') }}">
                    Now Playing
                </a>

                <a href="{{ route('movies.upcoming') }}">
                    Upcoming
                </a>

                <a href="{{ route('movies.top-rated') }}">
                    Top Rated
                </a>

            </nav>

            <div class="nav-actions">

                @auth

                    <a href="{{ route('watchlist.index') }}"
                       class="watchlist-link">
                        ❤️ Watchlist
                    </a>

                    <a href="{{ url('/dashboard') }}"
                       class="login-button">
                        Dashboard
                    </a>

                @else

                    <a href="{{ url('/login') }}"
                       class="login-button">
                        Login
                    </a>

                    <a href="{{ url('/register') }}"
                       class="register-button">
                        Register
                    </a>

                @endauth

            </div>

        </div>

    </header>


    <!-- =========================
         HERO SECTION
    ========================== -->

    <main>

        <section class="hero">

            <div class="hero-overlay"></div>

            <div class="hero-content">

                <p class="hero-label">
                    YOUR NEXT MOVIE STARTS HERE
                </p>

                <h1>
                    Discover Stories.<br>
                    <span>Find Your Next Favorite.</span>
                </h1>

                <p class="hero-description">
                    Explore movies from around the world,
                    discover new stories, and create your
                    personal movie watchlist.
                </p>

                <div class="hero-buttons">

                <a href="{{ url('/discover') }}"
                    class="primary-button">
                    🎬 Explore Movies
                </a>

                    <a href="#journey"
                       class="secondary-button">
                        Learn More ↓
                    </a>

                </div>

            </div>

        </section>


        <!-- =========================
             INTRODUCTION
        ========================== -->

        <section class="intro-section">

            <div class="section-container">

                <p class="section-label">
                    WELCOME TO MOVIE EXPLORER
                </p>

                <h2>
                    There's always another story
                    waiting to be discovered.
                </h2>

                <p class="intro-text">
                    Movie Explorer is your personal place to
                    discover movies, explore their stories,
                    and keep track of the films you want to watch.
                </p>

            </div>

        </section>


        <!-- =========================
             3 NARRATIVE SECTIONS
        ========================== -->

        <section id="journey" class="journey-section">

            <div class="section-container">

                <div class="section-heading">

                    <p class="section-label">
                        THE MOVIE JOURNEY
                    </p>

                    <h2>
                        From discovery to your watchlist.
                    </h2>

                </div>


                <div class="journey-grid">

                    <!-- 01 -->

                    <article class="journey-card">

                        <div class="journey-number">
                            01
                        </div>

                        <div class="journey-icon">
                            🔎
                        </div>

                        <h3>
                            Discover
                        </h3>

                        <p>
                            Browse movies and discover new
                            stories through our movie collection.
                        </p>

                    <a href="{{ url('/discover') }}">
                             Explore Movies →
                    </a>

                    </article>


                    <!-- 02 -->

                    <article class="journey-card">

                        <div class="journey-number">
                            02
                        </div>

                        <div class="journey-icon">
                            🎞️
                        </div>

                        <h3>
                            Explore
                        </h3>

                        <p>
                            Explore movie information including
                            ratings, descriptions, release dates,
                            and more.
                        </p>

                        <a href="{{ url('/discover') }}">
                            View Movies →
                        </a>

                    </article>


                    <!-- 03 -->

                    <article class="journey-card">

                        <div class="journey-number">
                            03
                        </div>

                        <div class="journey-icon">
                            ❤️
                        </div>

                        <h3>
                            Save
                        </h3>

                        <p>
                            Save movies to your personal watchlist
                            and keep track of the stories you want
                            to experience.
                        </p>

                        @auth

                            <a href="{{ route('watchlist.index') }}">
                                My Watchlist →

                            </a>

                        @else

                            <a href="{{ url('/login') }}">
                                Login to Save →

                            </a>

                        @endauth

                    </article>

                </div>

            </div>

        </section>


        <!-- =========================
             MOVIE CATEGORIES
        ========================== -->

        <section class="categories-section">

            <div class="section-container">

                <div class="section-heading">

                    <p class="section-label">
                        EXPLORE THE COLLECTION
                    </p>

                    <h2>
                        Find something for every mood.
                    </h2>

                </div>


                <div class="category-grid">

                    <a href="{{ route('movies.now-playing') }}"
                       class="category-card now-playing">

                        <div class="category-overlay"></div>

                        <div class="category-content">

                            <span>
                                🎥
                            </span>

                            <h3>
                                Now Playing
                            </h3>

                            <p>
                                See what's currently in theaters.
                            </p>

                        </div>

                    </a>


                    <a href="{{ route('movies.upcoming') }}"
                       class="category-card upcoming">

                        <div class="category-overlay"></div>

                        <div class="category-content">

                            <span>
                                🔥
                            </span>

                            <h3>
                                Upcoming
                            </h3>

                            <p>
                                Discover movies coming soon.
                            </p>

                        </div>

                    </a>


                    <a href="{{ route('movies.top-rated') }}"
                       class="category-card top-rated">

                        <div class="category-overlay"></div>

                        <div class="category-content">

                            <span>
                                ⭐
                            </span>

                            <h3>
                                Top Rated
                            </h3>

                            <p>
                                Explore movies loved by audiences.
                            </p>

                        </div>

                    </a>

                </div>

            </div>

        </section>


        <!-- =========================
             CALL TO ACTION
        ========================== -->

        <section class="cta-section">

            <div class="cta-content">

                <p class="section-label">
                    YOUR NEXT FAVORITE IS WAITING
                </p>

                <h2>
                    Ready to explore?
                </h2>

                <p>
                    Start discovering movies and find
                    something worth watching tonight.
                </p>

                <a href="{{ url('/discover') }}"
                   class="primary-button">

                    Start Exploring →

                </a>

            </div>

        </section>

    </main>


    <!-- =========================
         FOOTER
    ========================== -->

    <footer class="footer">

        <div class="footer-container">

            <div>

                <a href="{{ url('/') }}"
                   class="logo footer-logo">

                    <span>🎬</span>
                    Movie<span>Explorer</span>

                </a>

                <p>
                    Discover stories. Find your next favorite.
                </p>

            </div>


            <div class="footer-links">

                <a href="{{ url('/discover') }}">
                    Discover
                </a>

                <a href="{{ route('movies.now-playing') }}">
                    Now Playing
                </a>

                <a href="{{ route('movies.upcoming') }}">
                    Upcoming
                </a>

                <a href="{{ route('movies.top-rated') }}">
                    Top Rated
                </a>

            </div>

        </div>


        <div class="footer-bottom">

            <p>
                © {{ date('Y') }} Movie Explorer.
                All rights reserved.
            </p>

        </div>

    </footer>

</body>
</html>