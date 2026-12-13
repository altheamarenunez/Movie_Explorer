<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>Login - Movie Explorer</title>

    <style>

        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            min-height: 100vh;

            display: flex;
            align-items: center;
            justify-content: center;

            font-family: Arial, sans-serif;

            background:
                radial-gradient(
                    circle at top right,
                    rgba(237, 28, 36, .18),
                    transparent 40%
                ),
                #08080b;

            color: white;
        }

        .auth-card {
            width: 90%;
            max-width: 430px;

            background: #121216;

            border: 1px solid #29292f;

            border-radius: 16px;

            padding: 40px;

            box-shadow: 0 20px 60px rgba(0,0,0,.5);
        }

        .logo {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 35px;
        }

        .logo span {
            color: #ed1c24;
        }

        h1 {
            font-size: 35px;
            margin-bottom: 8px;
        }

        .subtitle {
            color: #85858e;
            margin-bottom: 30px;
        }

        label {
            display: block;
            margin-bottom: 8px;
            color: #ccc;
            font-size: 14px;
        }

        input {
            width: 100%;

            padding: 14px;

            margin-bottom: 20px;

            background: #1b1b20;

            border: 1px solid #36363d;

            border-radius: 8px;

            color: white;

            outline: none;
        }

        input:focus {
            border-color: #ed1c24;
        }

        button {
            width: 100%;

            padding: 14px;

            border: none;

            border-radius: 8px;

            background: #ed1c24;

            color: white;

            font-weight: bold;

            cursor: pointer;
        }

        .errors {
            color: #ff737a;

            margin-bottom: 20px;
        }

        .bottom {
            text-align: center;

            color: #85858e;

            margin-top: 25px;
        }

        .bottom a {
            color: #ed1c24;
        }

    </style>

</head>

<body>

<div class="auth-card">

    <div class="logo">
        🎬 Movie<span>Explorer</span>
    </div>

    <h1>
        Welcome Back
    </h1>

    <p class="subtitle">
        Login to continue exploring movies.
    </p>


    @if ($errors->any())

        <div class="errors">

            @foreach ($errors->all() as $error)

                <p>{{ $error }}</p>

            @endforeach

        </div>

    @endif


    <form
        method="POST"
        action="/login"
    >

        @csrf


        <label>
            Email
        </label>

        <input
            type="email"
            name="email"
            value="{{ old('email') }}"
            required
        >


        <label>
            Password
        </label>

        <input
            type="password"
            name="password"
            required
        >


        <label>

            <input
                type="checkbox"
                name="remember"
                value="1"
                style="width:auto;"
            >

            Remember me

        </label>


        <button type="submit">
            Login
        </button>

    </form>


    <div class="bottom">

        Don't have an account?

        <a href="/register">
            Register
        </a>

    </div>

</div>

</body>

</html>