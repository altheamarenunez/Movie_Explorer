<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\MovieController;
use App\Http\Controllers\WatchlistController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return view('welcome');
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
    ->middleware('guest');

Route::post('/register', [AuthController::class, 'register'])
    ->middleware('guest');

Route::get('/login', [AuthController::class, 'showLogin'])
    ->middleware('guest');

Route::post('/login', [AuthController::class, 'login'])
    ->middleware('guest');

Route::get('/dashboard', [AuthController::class, 'dashboard'])
    ->middleware('auth');

Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth');

Route::get('/react-test', function () {
    return Inertia::render('Home', [
        'message' => 'Welcome to Movie Explorer!',
    ]);
});

Route::middleware('auth')->group(function () {
    Route::get('/watchlist', [WatchlistController::class, 'index'])
        ->name('watchlist.index');

    Route::post('/watchlist', [WatchlistController::class, 'store'])
        ->name('watchlist.store');

    Route::put('/watchlist/{watchlist}', [WatchlistController::class, 'update'])
        ->name('watchlist.update');

    Route::delete('/watchlist/{watchlist}', [WatchlistController::class, 'destroy'])
        ->name('watchlist.destroy');
});
