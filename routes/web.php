
<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\MovieController;
use App\Http\Controllers\WatchlistController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home', [
        'message' => 'Welcome to Movie Explorer!',
    ]);
});

Route::get('/discover', function () {
    return Inertia::render('Discover');
});

Route::get('/movies/popular', function () {
    return Inertia::render('Movies', [
        'category' => 'popular',
    ]);
});

Route::get('/discover/now-playing', function () {
    return Inertia::render('Movies', [
        'category' => 'now-playing',
    ]);
});

Route::get('/discover/upcoming', function () {
    return Inertia::render('Movies', [
        'category' => 'upcoming',
    ]);
});

Route::get('/discover/top-rated', function () {
    return Inertia::render('Movies', [
        'category' => 'top-rated',
    ]);
});

Route::get('/test-tmdb', [MovieController::class, 'testTmdb']);

Route::get('/movies', [MovieController::class, 'index'])
    ->name('movies.index');

Route::get('/movies/now-playing', [MovieController::class, 'nowPlaying'])
    ->name('movies.now-playing');

Route::get('/movies/upcoming', [MovieController::class, 'upcoming'])
    ->name('movies.upcoming');

Route::get('/movies/top-rated', [MovieController::class, 'topRated'])
    ->name('movies.top-rated');

Route::get('/movies/search', [MovieController::class, 'search'])
    ->name('movies.search');

Route::get('/register', [AuthController::class, 'showRegister'])
    ->middleware('guest')
    ->name('register');

Route::post('/register', [AuthController::class, 'register'])
    ->middleware('guest')
    ->name('register.store');

Route::get('/login', [AuthController::class, 'showLogin'])
    ->middleware('guest')
    ->name('login');

Route::post('/login', [AuthController::class, 'login'])
    ->middleware('guest')
    ->name('login.store');

Route::get('/dashboard', [AuthController::class, 'dashboard'])
    ->middleware('auth')
    ->name('dashboard');

Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth')
    ->name('logout');

Route::get('/react-test', function () {
    return Inertia::render('Home', [
        'message' => 'Welcome to Movie Explorer!',
    ]);
});

Route::middleware('auth')->group(function () {
    Route::get('/my-watchlist', function () {
        return Inertia::render('Watchlist');
    })->name('watchlist.page');

    Route::get('/watchlist', [WatchlistController::class, 'index'])
        ->name('watchlist.index');

    Route::post('/watchlist', [WatchlistController::class, 'store'])
        ->name('watchlist.store');

    Route::put('/watchlist/{watchlist}', [WatchlistController::class, 'update'])
        ->name('watchlist.update');

    Route::delete('/watchlist/{watchlist}', [WatchlistController::class, 'destroy'])
        ->name('watchlist.destroy');
});
