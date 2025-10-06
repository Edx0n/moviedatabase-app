import React, { useState, useEffect } from 'react';
import { useMovieStore } from '../useMovieStore';

export function MovieForm() {
  const addMovie = useMovieStore((state) => state.addMovie);

  const [title, setTitle] = useState('');
  const [director, setDirector] = useState('');
  const [year, setYear] = useState('');
  const [genre, setGenre] = useState('');
  const [description, setDescription] = useState('');
  const [poster, setPoster] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && director && year && genre && description && poster) {
      const newMovie = {
        title,
        director,
        year: Number(year),
        genre,
        description,
        poster,
      };
      addMovie(newMovie);
      setTitle('');
      setDirector('');
      setYear('');
      setGenre('');
      setDescription('');
      setPoster('');
    } else {
      alert('Please fill in all fields to add a movie.');
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      // Check if the focused element is inside a form and prevent default if it's not a textarea
      if (event.key === 'Enter' && event.target.form) {
        if (event.target.tagName !== 'TEXTAREA') {
          event.preventDefault();
          handleSubmit(event); // Call submit handler
        }
      }
    };

    // Attach to document to catch Enter key presses anywhere for form submission
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [title, director, year, genre, description, poster]); // Re-run effect if dependencies change for handleSubmit closure

  return (
    <form onSubmit={handleSubmit} className="movie-form form-container">
      <h3>➕ Add New Movie</h3>
      <div className="form-group">
        <label htmlFor="title">Title:</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Movie Title"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="director">Director:</label>
        <input
          type="text"
          id="director"
          value={director}
          onChange={(e) => setDirector(e.target.value)}
          placeholder="Director's Name"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="year">Year:</label>
        <input
          type="number"
          id="year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          placeholder="Release Year"
          min="1900"
          max={new Date().getFullYear() + 5}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="genre">Genre:</label>
        <input
          type="text"
          id="genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          placeholder="e.g., Sci-Fi, Drama, Action"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="description">Description:</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Brief description of the movie..."
          required
        ></textarea>
      </div>
      <div className="form-group">
        <label htmlFor="poster">Poster URL:</label>
        <input
          type="url"
          id="poster"
          value={poster}
          onChange={(e) => setPoster(e.target.value)}
          placeholder="https://example.com/movie-poster.jpg"
          required
        />
      </div>
      <button type="submit" className="submit-btn">Add Movie</button>
    </form>
  );
}

