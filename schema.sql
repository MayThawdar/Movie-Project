-- Creates the database and the watchlist table for Movie Finder.
CREATE DATABASE IF NOT EXISTS movie_finder
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE movie_finder;

CREATE TABLE IF NOT EXISTS watchlist (
  id int NOT NULL AUTO_INCREMENT,
  tmdb_id int NOT NULL,
  type enum('movie','tv') NOT NULL,
  title varchar(255) NOT NULL,
  poster_path varchar(255) DEFAULT NULL,
  release_year smallint DEFAULT NULL,
  rating decimal(3,1) DEFAULT NULL,
  added_at timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY unique_item (tmdb_id, type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;