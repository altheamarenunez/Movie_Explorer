<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>Register - Movie Explorer</title>

    @vite([
        'resources/css/app.css',
        'resources/js/app.js'
    ])

</head>


<body class="auth-page">

<div class="auth-container">

    <div class="auth-brand">

        <a href="{{ url('/') }}"
           class="logo">

            🎬 Movie<span>Explorer</span>

        </a>

    </div>


    <div class="auth-card">

        <div class="auth-heading">

            <p class="section-label">
                JOIN MOVIE EXPLORER
            </p>

            <h1>
                Create Account
            </h1>

            <p>
                Start your movie journey today.
            </p>

        </div>


        @if ($errors->any())

            <div class="auth-errors">

                @foreach ($errors->all() as $error)

                    <p>
                        {{ $error }}
                    </p>

                @endforeach

            </div>

        @endif


        <form method="POST"
              action="/register"
              class="auth-form">

            @csrf


            <div class="form-group">

                <label for="name">
                    Name
                </label>

                <input
                    id="name"
                    type="text"
                    name="name"
                    value="{{ old('name') }}"
                    placeholder="Your name"
                    required
                >

            </div>


            <div class="form-group">

                <label for="email">
                    Email
                </label>

                <input
                    id="email"
                    type="email"
                    name="email"
                    value="{{ old('email') }}"
                    placeholder="you@example.com"
                    required
                >

            </div>


            <div class="form-group">

                <label for="password">
                    Password
                </label>

                <input
                    id="password"
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    required
                >

            </div>


            <div class="form-group">

                <label for="password_confirmation">
                    Confirm Password
                </label>

                <input
                    id="password_confirmation"
                    type="password"
                    name="password_confirmation"
                    placeholder="Confirm your password"
                    required
                >

            </div>


            <button type="submit"
                    class="auth-submit">

                Create Account

            </button>

        </form>


        <p class="auth-footer">

            Already have an account?

            <a href="/login">
                Login
            </a>

        </p>

    </div>


    <p class="auth-back">

        <a href="{{ url('/') }}">
            ← Back to Movie Explorer
        </a>

    </p>

</div>

</body>

</html>