import React from 'react';

export function MovieCard({ movie, onSelect }) {
  return (
    <div className="movie-card" onClick={() => onSelect(movie.id)} tabIndex={0} role="button" aria-label={`View details for ${movie.title}`}>
      <div className="movie-card-poster-container">
        <img src={movie.poster} alt={`${movie.title} Poster`} className="movie-card-poster" />
      </div>
      <div className="movie-card-info">
        <h3>{movie.title}</h3>
        <p><strong>Director:</strong> {movie.director}</p>
        <p><strong>Year:</strong> {movie.year}</p>
        <p><strong>Genre:</strong> {movie.genre}</p>
      </div>
    </div>
  );
}

