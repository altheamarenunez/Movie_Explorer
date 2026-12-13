<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\RequestException;

class MovieController extends Controller
{
    private function movieResponse($endpoint, $cacheKey, $message)
    {
        try {
            $movies = Cache::remember($cacheKey, 3600, function () use ($endpoint) {
                $response = Http::withToken(config('services.tmdb.token'))
                    ->acceptJson()
                    ->timeout(15)
                    ->get("https://api.themoviedb.org/3/movie/{$endpoint}");

                $response->throw();

                return $response->json('results', []);
            });

            return response()->json([
                'message' => $message,
                'movies' => $movies,
            ]);

        } catch (ConnectionException $e) {
            return response()->json([
                'message' => 'Unable to connect to the movie service. Please try again later.',
            ], 503);

        } catch (RequestException $e) {
            return response()->json([
                'message' => 'The movie service returned an error. Please try again later.',
                'tmdb_status' => $e->response->status(),
            ], 502);
        }
    }

    public function index()
    {
        return $this->movieResponse(
            'popular',
            'popular_movies',
            'Popular movies loaded successfully!'
        );
    }

    public function testTmdb()
    {
        return $this->movieResponse(
            'popular',
            'popular_movies',
            'TMDB connection successful!'
        );
    }

    public function nowPlaying()
    {
        return $this->movieResponse(
            'now_playing',
            'now_playing_movies',
            'Now playing movies loaded successfully!'
        );
    }

    public function upcoming()
    {
        return $this->movieResponse(
            'upcoming',
            'upcoming_movies',
            'Upcoming movies loaded successfully!'
        );
    }

    public function topRated()
    {
        return $this->movieResponse(
            'top_rated',
            'top_rated_movies',
            'Top rated movies loaded successfully!'
        );
    }

    public function search()
    {
        $query = trim(request('query', ''));

        if ($query === '') {
            return response()->json([
                'message' => 'Please provide a movie search query.',
            ], 422);
        }

        try {
            $response = Http::withToken(config('services.tmdb.token'))
                ->acceptJson()
                ->timeout(15)
                ->get('https://api.themoviedb.org/3/search/movie', [
                    'query' => $query,
                ]);

            $response->throw();

            return response()->json([
                'message' => 'Movie search successful!',
                'movies' => $response->json('results', []),
            ]);

        } catch (ConnectionException $e) {
            return response()->json([
                'message' => 'Unable to connect to the movie service. Please try again later.',
            ], 503);

        } catch (RequestException $e) {
            return response()->json([
                'message' => 'The movie service returned an error. Please try again later.',
                'tmdb_status' => $e->response->status(),
            ], 502);
        }
    }
}
