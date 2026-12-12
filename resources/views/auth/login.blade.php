
<!DOCTYPE html>
<html>
<head>
    <title>Login - Movie Explorer</title>
</head>
<body>

    <h1>Login</h1>

    @if ($errors->any())
        @foreach ($errors->all() as $error)
            <p style="color:red">{{ $error }}</p>
        @endforeach
    @endif

    <form method="POST" action="/login">
        @csrf

        <label>Email:</label>
        <input type="email" name="email" value="{{ old('email') }}" required>
        <br><br>

        <label>Password:</label>
        <input type="password" name="password" required>
        <br><br>

        <label>
            <input type="checkbox" name="remember" value="1">
            Remember me
        </label>
        <br><br>

        <button type="submit">Login</button>
    </form>

    <p>Don't have an account? <a href="/register">Register</a></p>

</body>
</html>
