<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\MovieController;
use App\Http\Controllers\WatchlistController;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;


/*
|--------------------------------------------------------------------------
| MAIN HOME PAGE
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    return view('home');
})->name('home');


/*
|--------------------------------------------------------------------------
| DISCOVER / POPULAR PAGE
|--------------------------------------------------------------------------
*/

Route::get('/discover', function () {
    return view('discover');
})->name('discover');


/*
|--------------------------------------------------------------------------
| SEPARATE MOVIE PAGES
|--------------------------------------------------------------------------
*/

Route::get('/discover/now-playing', function () {
    return view('now-playing');
})->name('discover.now-playing');


Route::get('/discover/upcoming', function () {
    return view('upcoming');
})->name('discover.upcoming');


Route::get('/discover/top-rated', function () {
    return view('top-rated');
})->name('discover.top-rated');


/*
|--------------------------------------------------------------------------
| TMDB TEST
|--------------------------------------------------------------------------
*/

Route::get('/test-tmdb', function () {

    $response = Http::withToken(
        config('services.tmdb.token')
    )->get(
        'https://api.themoviedb.org/3/movie/popular'
    );

    $response->throw();

    return response()->json([
        'message' => 'TMDB connection successful!',
        'sample_movie' => $response->json('results.0.title'),
    ]);

});


/*
|--------------------------------------------------------------------------
| MOVIE API ROUTES
|--------------------------------------------------------------------------
*/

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


/*
|--------------------------------------------------------------------------
| AUTHENTICATION ROUTES
|--------------------------------------------------------------------------
*/

Route::get('/register', [AuthController::class, 'showRegister'])
    ->middleware('guest');


Route::post('/register', [AuthController::class, 'register'])
    ->middleware('guest');


Route::get('/login', [AuthController::class, 'showLogin'])
    ->middleware('guest');


Route::post('/login', [AuthController::class, 'login'])
    ->middleware('guest');

Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth');


/*
|--------------------------------------------------------------------------
| WATCHLIST CRUD ROUTES
|--------------------------------------------------------------------------
*/

Route::middleware('auth')->group(function () {

    /*
    |--------------------------------------------------------------------------
    | WATCHLIST PAGE
    |--------------------------------------------------------------------------
    */

    Route::get(
        '/watchlist',
        [WatchlistController::class, 'index']
    )->name('watchlist.index');


    /*
    |--------------------------------------------------------------------------
    | WATCHLIST DATA
    |--------------------------------------------------------------------------
    */

    Route::get(
        '/watchlist/data',
        [WatchlistController::class, 'data']
    )->name('watchlist.data');


    /*
    |--------------------------------------------------------------------------
    | ADD MOVIE
    |--------------------------------------------------------------------------
    */

    Route::post(
        '/watchlist',
        [WatchlistController::class, 'store']
    )->name('watchlist.store');


    /*
    |--------------------------------------------------------------------------
    | UPDATE MOVIE
    |--------------------------------------------------------------------------
    */

    Route::put(
        '/watchlist/{watchlist}',
        [WatchlistController::class, 'update']
    )->name('watchlist.update');


    /*
    |--------------------------------------------------------------------------
    | DELETE MOVIE
    |--------------------------------------------------------------------------
    */

    Route::delete(
        '/watchlist/{watchlist}',
        [WatchlistController::class, 'destroy']
    )->name('watchlist.destroy');

});