
<!DOCTYPE html>
<html>
<head>
    <title>Dashboard - Movie Explorer</title>
</head>
<body>
    <h1>Welcome to Movie Explorer!</h1>

    <p>Hello, {{ auth()->user()->name }}!</p>
    <p>You are successfully logged in.</p>

    <form method="POST" action="/logout">
        @csrf
        <button type="submit">Logout</button>
    </form>
</body>
</html>
