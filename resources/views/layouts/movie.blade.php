<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>
        @yield('title', 'Movie Explorer')
    </title>


    <style>

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }


        body {

            font-family:
                Arial,
                Helvetica,
                sans-serif;

            background: #08080b;

            color: #ffffff;

            min-height: 100vh;

        }


        a {

            color: inherit;

            text-decoration: none;

        }


        button,
        input {

            font-family: inherit;

        }


        /* NAVIGATION */

        .main-nav {

            position: sticky;

            top: 0;

            z-index: 1000;

            display: flex;

            align-items: center;

            justify-content: space-between;

            padding: 18px 5%;

            background:
                rgba(
                    8,
                    8,
                    11,
                    0.97
                );

            border-bottom:
                1px solid #24242a;

        }


        .brand {

            font-size: 22px;

            font-weight: bold;

            white-space: nowrap;

        }


        .brand span {

            color: #ed1c24;

        }


        .nav-links {

            display: flex;

            align-items: center;

            gap: 22px;

        }


        .nav-links a {

            color: #cccccc;

            font-size: 14px;

            transition: 0.2s ease;

        }


        .nav-links a:hover {

            color: #ffffff;

        }


        .nav-button {

            background: #ed1c24;

            color: #ffffff !important;

            padding:
                9px 16px;

            border-radius: 5px;

        }


        .nav-button:hover {

            background: #c9151c;

        }


        .logout-button {

            border: none;

            background: transparent;

            color: #cccccc;

            cursor: pointer;

            font-size: 14px;

        }


        .logout-button:hover {

            color: #ffffff;

        }


        /* GENERAL PAGE */

        .page-container {

            width: 90%;

            max-width: 1400px;

            margin: 0 auto;

            padding:
                45px 0 70px;

        }


        .page-header {

            margin-bottom: 30px;

        }


        .page-header h1 {

            font-size: 38px;

            margin-bottom: 10px;

        }


        .page-header p {

            color: #999999;

            font-size: 16px;

        }


        /* MOVIE GRID */

        .movie-grid {

            display: grid;

            grid-template-columns:
                repeat(
                    auto-fill,
                    minmax(
                        180px,
                        1fr
                    )
                );

            gap: 25px;

        }


        .movie-card {

            background: #121216;

            border:
                1px solid #24242a;

            border-radius: 8px;

            overflow: hidden;

            transition:
                transform 0.2s ease,
                border-color 0.2s ease;

        }


        .movie-card:hover {

            transform:
                translateY(-5px);

            border-color:
                #ed1c24;

        }


        .movie-poster {

            width: 100%;

            aspect-ratio:
                2 / 3;

            object-fit: cover;

            background: #1c1c21;

            display: block;

        }


        .movie-info {

            padding: 15px;

        }


        .movie-title {

            font-size: 16px;

            font-weight: bold;

            margin-bottom: 8px;

            line-height: 1.3;

        }


        .movie-date {

            color: #888888;

            font-size: 13px;

            margin-bottom: 8px;

        }


        .movie-rating {

            color: #ed1c24;

            font-size: 14px;

            margin-bottom: 12px;

        }


        .movie-actions {

            display: flex;

            gap: 8px;

            flex-wrap: wrap;

        }


        .small-button {

            border: none;

            background: #25252b;

            color: #ffffff;

            padding:
                8px 10px;

            border-radius: 4px;

            cursor: pointer;

            font-size: 12px;

        }


        .small-button:hover {

            background: #ed1c24;

        }


        .loading {

            padding: 50px;

            text-align: center;

            color: #888888;

        }


        .error-message {

            padding: 20px;

            background: #351317;

            border:
                1px solid #ed1c24;

            border-radius: 6px;

            color: #ffffff;

        }


        /* FOOTER */

        footer {

            border-top:
                1px solid #24242a;

            padding:
                30px 5%;

            text-align: center;

            color: #777777;

            font-size: 13px;

        }


        /* MOBILE */

        @media (max-width: 900px) {

            .main-nav {

                flex-direction: column;

                gap: 15px;

            }


            .nav-links {

                flex-wrap: wrap;

                justify-content: center;

                gap: 14px;

            }

        }


        @media (max-width: 600px) {

            .page-container {

                width: 92%;

            }


            .movie-grid {

                grid-template-columns:
                    repeat(
                        2,
                        1fr
                    );

                gap: 15px;

            }

        }

    </style>


    @yield('styles')

</head>


<body>


<nav class="main-nav">


    <!-- MAIN HOME -->

    <a
        href="/"
        class="brand"
    >
        🎬 Movie<span>Explorer</span>
    </a>


    <div class="nav-links">


        <!-- HOME -->

        <a href="/">
            Home
        </a>


        <!-- DISCOVER / POPULAR -->

        <a href="/discover">
            Popular
        </a>


        <!-- SEPARATE PAGE -->

        <a href="/discover/now-playing">
            Now Playing
        </a>


        <!-- SEPARATE PAGE -->

        <a href="/discover/upcoming">
            Upcoming
        </a>


        <!-- SEPARATE PAGE -->

        <a href="/discover/top-rated">
            Top Rated
        </a>


        @auth


            <a href="/watchlist">
                My Watchlist
            </a>

            <form
                method="POST"
                action="/logout"
                style="display: inline;"
            >

                @csrf

                <button
                    type="submit"
                    class="logout-button"
                >
                    Logout
                </button>

            </form>


        @else


            <a href="/login">
                Login
            </a>


            <a
                href="/register"
                class="nav-button"
            >
                Register
            </a>


        @endauth


    </div>

</nav>


<main>

    @yield('content')

</main>


<footer>

    <p>
        © {{ date('Y') }}
        Movie Explorer.
        All rights reserved.
    </p>

</footer>


@yield('scripts')


</body>

</html>