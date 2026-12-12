
<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MovieController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/test-tmdb', function () {
    $response = \Illuminate\Support\Facades\Http::withToken(
        config('services.tmdb.token')
    )->get('https://api.themoviedb.org/3/movie/popular');

    $response->throw();

    return response()->json([
        'message' => 'TMDB connection successful!',
        'sample_movie' => $response->json('results.0.title'),
    ]);
});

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
