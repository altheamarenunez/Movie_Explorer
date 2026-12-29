
# MOVIE EXPLORER

## Project Overview

Movie Explorer is a web application that allows users to discover and explore movies using movie information from The Movie Database (TMDB) API. Users can browse different movie categories, search for movies, view movie information, and save movies to their personal watchlists.

The application is developed using Laravel, React, and Inertia.js, with PostgreSQL as its database management system.

## Narrative Theme Justification

Movie Explorer follows a movie-discovery theme designed to help users explore different movie categories, discover films, and organize movies they want to watch.

The application's sections guide users through the movie discovery experience, from browsing available movies to managing a personal watchlist. Its dark cinema-inspired interface, combined with red accents and movie-related visual elements, reinforces the identity of the application and creates a consistent movie-themed experience.

## Project Objectives

- Allow users to discover different movies.
- Display movie information such as titles, posters, release dates, and ratings.
- Allow users to search for movies.
- Allow users to register and log in to their accounts.
- Allow users to manage their personal watchlists.
- Provide a simple and user-friendly movie browsing experience.

## Technologies Used

| Technology | Purpose |
|---|---|
| Laravel | Backend framework |
| PHP | Backend programming language |
| React | Frontend user interface |
| Inertia.js | Connects Laravel and React |
| PostgreSQL | Database management system |
| TMDB API | Provides movie information |
| Tailwind CSS | Frontend styling |
| Vite | Frontend development and build tool |
| Git and GitHub | Version control and collaboration |

## Main Features

### 1. Movie Discovery

Browse different movie categories, including popular movies, now playing, upcoming movies, and top-rated movies.

### 2. Movie Search

Search for movies by entering a movie title.

### 3. Movie Information

Explore movie information, including movie titles, posters, release dates, and ratings.

### 4. User Authentication

Create an account, log in, and log out securely.

### 5. My Watchlist

Manage a personal movie watchlist by:

- Adding movies.
- Viewing saved movies.
- Updating movie status.
- Adding or editing personal reviews.
- Deleting saved movies.

## API Attribution

This product uses the TMDB API but is not endorsed or certified by TMDB.

Movie data is retrieved from The Movie Database (TMDB).

Website: https://www.themoviedb.org/

## Installation and Setup

Follow these instructions to run Movie Explorer on your local computer.

### Prerequisites

Make sure the following tools are installed:

- PHP 8.2 or higher
- Composer
- Node.js and npm
- PostgreSQL
- Git

### Step 1: Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/altheamarenunez/Movie_Explorer.git
```

### Step 2: Open the Project Folder

```bash
cd Movie_Explorer
```

### Step 3: Install PHP Dependencies

```bash
composer install
```

### Step 4: Install Frontend Dependencies

```bash
npm install
```

### Step 5: Configure the Environment File

Create your `.env` file by copying the example:

```bash
copy .env.example .env
```

Generate the Laravel application key:

```bash
php artisan key:generate
```

Open the `.env` file and configure your PostgreSQL database credentials:

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=movie_explorer
DB_USERNAME=postgres
DB_PASSWORD=your_password
```

Replace the example credentials with your actual PostgreSQL database details.

### Step 6: Configure the TMDB API

Get your TMDB API access token and add it to your `.env` file:

```env
TMDB_READ_ACCESS_TOKEN=your_tmdb_access_token
```

Replace the example value with your actual TMDB access token.

**Important:** Do not share or upload your `.env` file to GitHub because it contains private credentials.

### Step 7: Run Database Migrations

Make sure your PostgreSQL database has been created. Then run:

```bash
php artisan migrate
```

### Step 8: Run the Application

Open two terminals inside the project folder.

**Terminal 1 – Start Laravel**

```bash
php artisan serve
```

**Terminal 2 – Start Vite**

```bash
npm run dev
```

Open the local URL displayed by Laravel in your web browser.

## Testing

To run the project's automated tests, use:

```bash
php artisan test
```

The Watchlist CRUD tests cover:

- Viewing a user's watchlist.
- Adding a movie to the watchlist.
- Preventing duplicate movie entries for the same user.
- Updating movie status and reviews.
- Preventing users from modifying another user's records.
- Deleting saved movies.
- Allowing different users to save the same movie.

Final test results should be updated after testing the complete application.

## Technical Implementation

### Public API Integration

The application uses Laravel's HTTP client to retrieve movie information from TMDB. API responses for movie categories are cached for one hour to reduce repeated requests. The application also handles API connection and response errors.

### User Authentication

Users can register, log in, and log out. Authentication protects personal watchlist features and ensures users can only manage their own saved records.

### Watchlist CRUD

The watchlist uses Laravel models, controllers, and database migrations to perform Create, Read, Update, and Delete operations. Each watchlist record is associated with a specific user.

### Frontend Integration

React provides the user interface, while Inertia.js connects the React pages with the Laravel application.

## Developers

**Group Members:**

- Charles Andre P. Reyes – Frontend Design and User Interface
- Althea Marie L. Nuñez – Backend Development, API Integration, Database, and Authentication
- Rhian Louise L. Mamayabay – Watchlist CRUD, Testing, and Documentation

## Credits and Disclosure

This project uses third-party technologies and resources to support its development.

- TMDB API – Movie information.
- Laravel – Backend framework.
- React – Frontend library.
- Inertia.js – Frontend and backend integration.
- Tailwind CSS – Styling.
- AI tools, templates, and external code – To be disclosed based on the resources actually used by the group.

## Project Repository

GitHub: https://github.com/altheamarenunez/Movie_Explorer

---

**Course:** IT 110 – Web Systems and Technologies  
**Project:** Movie Explorer  
**Academic Year:** 2025–2026
