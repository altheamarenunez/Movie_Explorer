<?php

namespace App\Http\Controllers;

use App\Models\Watchlist;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class WatchlistController extends Controller
{
    // READ: Display the logged-in user's watchlist
    public function index()
    {
        $watchlists = auth()->user()->watchlists()
            ->latest()
            ->get();

        return response()->json($watchlists);
    }

    // CREATE: Save a movie to the watchlist
    public function store(Request $request)
    {
        $validated = $request->validate([
            'movie_id' => [
                'required',
                'integer',
                Rule::unique('watchlists', 'movie_id')
                    ->where('user_id', $request->user()->id),
            ],
            'movie_title' => 'required|string|max:255',
            'poster_path' => 'nullable|string',
        ]);

        $watchlist = $request->user()->watchlists()
            ->create($validated);

        return response()->json([
            'message' => 'Movie added to your watchlist!',
            'watchlist' => $watchlist,
        ], 201);
    }

    // UPDATE: Change movie status or review
    public function update(Request $request, Watchlist $watchlist)
    {
        $watchlist = $request->user()->watchlists()
            ->findOrFail($watchlist->id);

        $validated = $request->validate([
            'status' => 'sometimes|required|in:Want to Watch,Watched',
            'review' => 'sometimes|nullable|string',
        ]);

        $watchlist->update($validated);

        return response()->json([
            'message' => 'Watchlist updated successfully!',
            'watchlist' => $watchlist,
        ]);
    }

    // DELETE: Remove a movie from the watchlist
    public function destroy(Watchlist $watchlist)
    {
        $watchlist = auth()->user()->watchlists()
            ->findOrFail($watchlist->id);

        $watchlist->delete();

        return response()->json([
            'message' => 'Movie removed from your watchlist!',
        ]);
    }
}
