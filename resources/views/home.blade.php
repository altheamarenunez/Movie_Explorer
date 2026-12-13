@extends('layouts.movie')

@section('title', 'Home - Movie Explorer')

@section('styles')
<style>
    /* =========================
       HOMEPAGE
    ========================= */

    .home-page {
        min-height: calc(100vh - 80px);
        position: relative;
        overflow: hidden;
        background:
            radial-gradient(
                circle at 75% 35%,
                rgba(237, 28, 36, 0.20),
                transparent 30%
            ),
            radial-gradient(
                circle at 15% 80%,
                rgba(237, 28, 36, 0.10),
                transparent 30%
            ),
            linear-gradient(
                135deg,
                #050505 0%,
                #0b0b0d 45%,
                #111116 100%
            );
    }

    /* Cinematic glow */

    .home-page::before {
        content: "";
        position: absolute;
        width: 500px;
        height: 500px;
        right: -180px;
        top: 80px;
        background: rgba(237, 28, 36, 0.08);
        border-radius: 50%;
        filter: blur(100px);
        pointer-events: none;
    }

    .home-page::after {
        content: "";
        position: absolute;
        width: 400px;
        height: 400px;
        left: -180px;
        bottom: -100px;
        background: rgba(237, 28, 36, 0.05);
        border-radius: 50%;
        filter: blur(100px);
        pointer-events: none;
    }

    /* =========================
       HERO
    ========================= */

    .hero {
        min-height: 650px;
        max-width: 1200px;
        margin: auto;
        padding: 100px 30px 70px;

        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 60px;

        position: relative;
        z-index: 2;
    }

    .hero-content {
        max-width: 650px;
    }

    /* Logo */

    .movie-logo {
        display: inline-flex;
        align-items: center;
        gap: 12px;

        margin-bottom: 25px;

        font-size: 24px;
        font-weight: 800;
        letter-spacing: 1px;
        color: white;
    }

    .logo-icon {
        width: 48px;
        height: 38px;

        display: flex;
        align-items: center;
        justify-content: center;

        background: #ed1c24;
        color: white;

        border-radius: 5px;

        font-size: 22px;

        box-shadow:
            0 0 20px rgba(237, 28, 36, 0.35);
    }

    .logo-text span {
        color: #ed1c24;
    }

    /* Small badge */

    .hero-badge {
        display: inline-block;

        padding: 8px 15px;

        margin-bottom: 20px;

        border: 1px solid rgba(237, 28, 36, 0.4);

        border-radius: 30px;

        color: #ed1c24;

        font-size: 12px;
        font-weight: bold;

        letter-spacing: 1.5px;

        text-transform: uppercase;

        background: rgba(237, 28, 36, 0.06);
    }

    .hero h1 {
        font-size: clamp(48px, 7vw, 82px);

        line-height: 0.95;

        margin: 0 0 25px;

        font-weight: 900;

        letter-spacing: -3px;
    }

    .hero h1 span {
        color: #ed1c24;
    }

    .hero-description {
        max-width: 600px;

        color: #a5a5a8;

        font-size: 17px;

        line-height: 1.8;

        margin-bottom: 35px;
    }

    /* Buttons */

    .hero-buttons {
        display: flex;

        gap: 14px;

        flex-wrap: wrap;
    }

    .hero-button {
        display: inline-flex;

        align-items: center;

        justify-content: center;

        padding: 14px 25px;

        border-radius: 6px;

        text-decoration: none;

        font-size: 14px;

        font-weight: 700;

        transition: 0.25s;

        border: 1px solid transparent;
    }

    .primary-button {
        background: #ed1c24;

        color: white;

        box-shadow:
            0 8px 25px rgba(237, 28, 36, 0.20);
    }

    .primary-button:hover {
        background: #c9151c;

        transform: translateY(-2px);
    }

    .secondary-button {
        background: rgba(255, 255, 255, 0.04);

        border-color: #33333a;

        color: white;
    }

    .secondary-button:hover {
        border-color: #ed1c24;

        color: #ed1c24;

        transform: translateY(-2px);
    }

    /* =========================
       CINEMA ILLUSTRATION
    ========================= */

    .cinema-art {
        width: 430px;
        height: 430px;

        position: relative;

        flex-shrink: 0;
    }

    /* Big circle */

    .reel {
        width: 290px;
        height: 290px;

        position: absolute;

        top: 55px;
        left: 70px;

        border-radius: 50%;

        border: 25px solid #17171b;

        background:
            radial-gradient(
                circle,
                #ed1c24 0 18px,
                #111 19px 38px,
                #ed1c24 39px 46px,
                #17171b 47px
            );

        box-shadow:
            0 0 0 1px #2a2a2f,
            0 0 70px rgba(237, 28, 36, 0.18);
    }

    .reel::before,
    .reel::after {
        content: "";

        position: absolute;

        inset: 28px;

        border-radius: 50%;

        border: 18px dotted #323238;
    }

    .reel-hole {
        position: absolute;

        width: 28px;
        height: 28px;

        background: #050505;

        border-radius: 50%;

        border: 5px solid #ed1c24;
    }

    .hole-1 {
        top: 38px;
        left: 105px;
    }

    .hole-2 {
        bottom: 38px;
        left: 105px;
    }

    .hole-3 {
        left: 35px;
        top: 115px;
    }

    .hole-4 {
        right: 35px;
        top: 115px;
    }

    /* Film strip */

    .film-strip {
        position: absolute;

        width: 520px;
        height: 70px;

        background: #111114;

        border-top: 8px solid #27272c;
        border-bottom: 8px solid #27272c;

        transform: rotate(-25deg);

        right: -75px;
        bottom: 45px;

        opacity: 0.85;

        box-shadow:
            0 0 20px rgba(0, 0, 0, 0.5);
    }

    .film-strip::before,
    .film-strip::after {
        content: "";

        position: absolute;

        left: 0;
        right: 0;

        height: 10px;

        background:
            repeating-linear-gradient(
                90deg,
                #333 0,
                #333 18px,
                transparent 18px,
                transparent 35px
            );
    }

    .film-strip::before {
        top: -5px;
    }

    .film-strip::after {
        bottom: -5px;
    }

    /* Clapper */

    .clapper {
        position: absolute;

        width: 190px;
        height: 115px;

        left: -15px;
        bottom: 45px;

        background: #151519;

        border: 1px solid #333;

        border-radius: 8px;

        transform: rotate(-8deg);

        box-shadow:
            0 20px 40px rgba(0, 0, 0, 0.5);
    }

    .clapper-top {
        height: 30px;

        background:
            repeating-linear-gradient(
                120deg,
                #ed1c24 0,
                #ed1c24 20px,
                #ffffff 20px,
                #ffffff 40px
            );

        border-radius: 7px 7px 0 0;
    }

    .clapper-text {
        padding: 18px;

        color: #777;

        font-size: 11px;

        letter-spacing: 2px;
    }

    /* =========================
       FEATURES
    ========================= */

    .features {
        max-width: 1200px;

        margin: 0 auto;

        padding: 30px 30px 90px;

        position: relative;

        z-index: 3;
    }

    .section-title {
        text-align: center;

        margin-bottom: 40px;
    }

    .section-title h2 {
        font-size: 32px;

        margin-bottom: 10px;
    }

    .section-title h2 span {
        color: #ed1c24;
    }

    .section-title p {
        color: #777;

        font-size: 14px;
    }

    .feature-grid {
        display: grid;

        grid-template-columns:
            repeat(3, 1fr);

        gap: 20px;
    }

    .feature-card {
        padding: 30px;

        background:
            linear-gradient(
                145deg,
                rgba(255,255,255,0.05),
                rgba(255,255,255,0.015)
            );

        border: 1px solid #26262b;

        border-radius: 10px;

        transition: 0.3s;
    }

    .feature-card:hover {
        transform: translateY(-5px);

        border-color: rgba(237, 28, 36, 0.5);

        box-shadow:
            0 15px 40px rgba(0, 0, 0, 0.25);
    }

    .feature-icon {
        width: 50px;
        height: 50px;

        display: flex;

        align-items: center;
        justify-content: center;

        background: rgba(237, 28, 36, 0.1);

        color: #ed1c24;

        border-radius: 8px;

        font-size: 23px;

        margin-bottom: 20px;
    }

    .feature-card h3 {
        margin-bottom: 10px;

        font-size: 19px;
    }

    .feature-card p {
        color: #888;

        line-height: 1.7;

        font-size: 14px;
    }

    /* =========================
       RESPONSIVE
    ========================= */

    @media (max-width: 900px) {

        .hero {
            flex-direction: column;

            text-align: center;

            padding-top: 70px;
        }

        .hero-content {
            max-width: 750px;
        }

        .hero-description {
            margin-left: auto;
            margin-right: auto;
        }

        .hero-buttons {
            justify-content: center;
        }

        .cinema-art {
            transform: scale(0.85);

            margin-top: -30px;
        }

        .feature-grid {
            grid-template-columns:
                1fr;
        }
    }

    @media (max-width: 600px) {

        .hero {
            padding-left: 20px;
            padding-right: 20px;
        }

        .hero h1 {
            font-size: 50px;

            letter-spacing: -2px;
        }

        .hero-description {
            font-size: 15px;
        }

        .cinema-art {
            transform: scale(0.65);

            width: 430px;

            margin-left: -60px;
            margin-right: -60px;
        }

        .feature-grid {
            gap: 15px;
        }

        .feature-card {
            padding: 25px;
        }
    }
</style>
@endsection


@section('content')

<div class="home-page">

    <!-- =========================
         HERO
    ========================= -->

    <section class="hero">

        <div class="hero-content">

            <div class="movie-logo">

                <div class="logo-icon">
                    🎬
                </div>

                <div class="logo-text">
                    Movie<span>Explorer</span>
                </div>

            </div>


            <div class="hero-badge">
                Your Movie Destination
            </div>


            <h1>
                Your Next
                <span>Movie</span>
                Starts Here.
            </h1>


            <p class="hero-description">
                Discover popular movies, explore what's
                playing now, find upcoming releases, and
                save your favorite movies to your personal
                watchlist.
            </p>


            <div class="hero-buttons">

                <a
                    href="/discover"
                    class="hero-button primary-button"
                >
                    🎬 Explore Movies
                </a>

                <a
                    href="/discover/now-playing"
                    class="hero-button secondary-button"
                >
                    ▶ Now Playing
                </a>

            </div>

        </div>


        <!-- CINEMA ART -->

        <div class="cinema-art">

            <div class="reel">

                <div class="reel-hole hole-1"></div>
                <div class="reel-hole hole-2"></div>
                <div class="reel-hole hole-3"></div>
                <div class="reel-hole hole-4"></div>

            </div>


            <div class="film-strip"></div>


            <div class="clapper">

                <div class="clapper-top"></div>

                <div class="clapper-text">
                    MOVIE EXPLORER
                    <br>
                    ONE MOVIE AT A TIME
                </div>

            </div>

        </div>

    </section>


    <!-- =========================
         FEATURES
    ========================= -->

    <section class="features">

        <div class="section-title">

            <h2>
                Everything You Need to
                <span>Explore Movies</span>
            </h2>

            <p>
                Find your next favorite movie in one place.
            </p>

        </div>


        <div class="feature-grid">


            <!-- CARD 1 -->

            <div class="feature-card">

                <div class="feature-icon">
                    🔎
                </div>

                <h3>
                    Discover Movies
                </h3>

                <p>
                    Search for movies using our movie
                    discovery system and find titles that
                    match what you want to watch.
                </p>

            </div>


            <!-- CARD 2 -->

            <div class="feature-card">

                <div class="feature-icon">
                    🎥
                </div>

                <h3>
                    Explore Categories
                </h3>

                <p>
                    Browse popular, now playing, upcoming,
                    and top-rated movies from TMDB.
                </p>

            </div>


            <!-- CARD 3 -->

            <div class="feature-card">

                <div class="feature-icon">
                    ⭐
                </div>

                <h3>
                    Build Your Watchlist
                </h3>

                <p>
                    Save movies you want to watch and keep
                    track of the movies you have already seen.
                </p>

            </div>


        </div>

    </section>

</div>

@endsection