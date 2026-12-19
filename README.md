# MOVIQUE | Movie and Series Discovery App

A web app for discovering movies and series. It uses React for the front end, PHP for the back end, MySQL for the watchlist, and data from the TMDB API.

I built it as a portfolio project to practice full-stack development.

## Screenshots

![Home page with featured title, genre chips and poster grid](images/home1.png)

![Poster grid](images/home2.png)

![Mood picker](images/mood-picker.png)

![Detail page with trailer and cast](images/detail.png)

![Watchlist](images/watchlist.png)

Mobile view:

<img src="images/mobile.png" alt="Mobile view" width="300">

## Features

- Browse popular movies, series and animation
- Filter by genre
- Pick a mood (Happy, Excited, Relaxed, Sad, Scared, Curious) to see matching titles
- Search by title
- Pagination
- Detail page with trailer, cast, rating, overview, release date and running time
- Watchlist: add, view and remove titles (saved in MySQL)
- Filters, search and page number are kept in the URL, so a refresh keeps your place, links can be shared, and going back from a detail  page returns to the same list
- Responsive layout for desktop and mobile

## Tech stack

- Front end: React, Vite, react-router, CSS
- Back end: PHP 8.3, cURL
- Database: MySQL 8, accessed with PDO
- Data: TMDB API

## How it works

```
React (browser)  ->  PHP (my API)  ->  TMDB API
```

The React app never calls TMDB directly. It calls my own PHP files, and PHP calls TMDB with the API token. This keeps the token on the server, so it is never visible in the browser.

## Setup

You need Node.js, PHP 8.3 (with the `curl` and `pdo_mysql` extensions enabled), and MySQL 8.

1. **Get a TMDB token.** Create a free account at [themoviedb.org](https://www.themoviedb.org/), then copy the "API Read Access Token" from your account's API settings.

2. **Create the database.** Run `schema.sql` in MySQL. It creates the `movie_finder` database and the `watchlist` table.

3. **Add your config.** Copy `api/config.example.php` to `api/config.php` and fill in:
   - `tmdb_token`
   - `db_host`, `db_name`, `db_user`, `db_pass`

   Do not use the `root` user. Create your own MySQL user with access to `movie_finder` only. `config.php` is in `.gitignore`, so it is never committed.

4. **Start the PHP server** from the project folder:

   ```
   php -S localhost:8000 -t api
   ```

5. **Start the front end** in a second terminal:

   ```
   cd web
   npm install
   npm run dev
   ```

6. Open `http://localhost:5173`.

If PHP shows "SSL certificate problem" on Windows, download `https://curl.se/ca/cacert.pem`, save it somewhere, and set `curl.cainfo` and `openssl.cafile` to that path in `php.ini`. Then restart the PHP server.

## Watchlist API

`api/watchlist.php`

| Method | What it does |
| --- | --- |
| `GET` | Returns the whole watchlist, newest first |
| `POST` | Adds one title (JSON body with `tmdb_id`, `type`, `title`, and optional `poster_path`, `release_year`, `rating`) |
| `DELETE` | Removes one title (`?tmdb_id=...&type=movie` or `tv`) |

The server checks all input. It returns `400` for invalid data, `409` if the title is already saved, and `404` when removing a title that is not in the list. Database queries use prepared statements.

## Known limitations

- TMDB's series genre list has no Horror, Thriller, Romance, History or Music. "Sci-Fi & Fantasy" and "War & Politics" are combined genres. Because of this, the "Scared" mood is milder for series.
- TMDB allows only 500 pages of results.
- Search works by title only. Genre and mood filters do not apply while searching.
- The "Popular" lists come from TMDB's discover endpoint, not from a "trending this week" list.
- The watchlist has no login. It is one shared list.
- It runs locally only. The allowed origin (`http://localhost:5173`) is set in the PHP files.

## Attribution

This website uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.
