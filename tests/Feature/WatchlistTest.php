<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WatchlistTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_view_their_watchlist(): void
    {
        $user = User::factory()->create();

        $user->watchlists()->create([
            'movie_id' => 123,
            'movie_title' => 'The Avengers',
            'poster_path' => '/avengers.jpg',
        ]);

        $response = $this->actingAs($user)
            ->getJson('/watchlist');

        $response->assertOk()
            ->assertJsonFragment([
                'movie_title' => 'The Avengers',
            ]);
    }

    public function test_user_can_add_a_movie_to_watchlist(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)
            ->postJson('/watchlist', [
                'movie_id' => 456,
                'movie_title' => 'Spider-Man',
                'poster_path' => '/spiderman.jpg',
            ]);

        $response->assertCreated();

        $this->assertDatabaseHas('watchlists', [
            'user_id' => $user->id,
            'movie_id' => 456,
            'movie_title' => 'Spider-Man',
        ]);
    }

    
    public function test_user_cannot_add_duplicate_movie(): void
    {
        $user = User::factory()->create();

        $user->watchlists()->create([
            'movie_id' => 789,
            'movie_title' => 'Iron Man',
        ]);

        $response = $this->actingAs($user)
            ->postJson('/watchlist', [
                'movie_id' => 789,
                'movie_title' => 'Iron Man',
            ]);

        $response->assertUnprocessable();
    }

    public function test_user_can_update_watchlist_movie(): void
    {
        $user = User::factory()->create();

        $movie = $user->watchlists()->create([
            'movie_id' => 111,
            'movie_title' => 'Batman',
        ]);

        $response = $this->actingAs($user)
            ->putJson('/watchlist/' . $movie->id, [
                'status' => 'Watched',
                'review' => 'Great movie!',
            ]);

        $response->assertOk();

        $this->assertDatabaseHas('watchlists', [
            'id' => $movie->id,
            'status' => 'Watched',
            'review' => 'Great movie!',
        ]);
    }

    public function test_user_cannot_update_another_users_movie(): void
    {
        $owner = User::factory()->create();
        $anotherUser = User::factory()->create();

        $movie = $owner->watchlists()->create([
            'movie_id' => 222,
            'movie_title' => 'Superman',
        ]);

        $response = $this->actingAs($anotherUser)
            ->putJson('/watchlist/' . $movie->id, [
                'status' => 'Watched',
            ]);

        $response->assertNotFound();
    }

    public function test_user_can_delete_their_movie(): void
    {
        $user = User::factory()->create();

        $movie = $user->watchlists()->create([
            'movie_id' => 333,
            'movie_title' => 'Thor',
        ]);

        $response = $this->actingAs($user)
            ->deleteJson('/watchlist/' . $movie->id);

        $response->assertOk();

        $this->assertDatabaseMissing('watchlists', [
            'id' => $movie->id,
        ]);
    }

    public function test_user_cannot_delete_another_users_movie(): void
    {
        $owner = User::factory()->create();
        $anotherUser = User::factory()->create();

        $movie = $owner->watchlists()->create([
            'movie_id' => 444,
            'movie_title' => 'Doctor Strange',
        ]);

        $response = $this->actingAs($anotherUser)
            ->deleteJson('/watchlist/' . $movie->id);

        $response->assertNotFound();

        $this->assertDatabaseHas('watchlists', [
            'id' => $movie->id,
        ]);
    }

    public function test_different_users_can_save_the_same_movie(): void
    {
        $userOne = User::factory()->create();
        $userTwo = User::factory()->create();

        $userOne->watchlists()->create([
            'movie_id' => 555,
            'movie_title' => 'Avatar',
        ]);

        $response = $this->actingAs($userTwo)
            ->postJson('/watchlist', [
                'movie_id' => 555,
                'movie_title' => 'Avatar',
            ]);

        $response->assertCreated();

        $this->assertDatabaseCount('watchlists', 2);
    }
}
