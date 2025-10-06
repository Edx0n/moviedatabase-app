import React, { useEffect, useCallback } from 'react';
import { useMovieStore } from './useMovieStore';
import { Header } from './components/Header.jsx';
import { MovieCard } from './components/MovieCard.jsx';
import { MovieDetail } from './components/MovieDetail.jsx';
import { MovieForm } from './components/MovieForm.jsx';

function App() {
  const movies = useMovieStore((state) => state.movies);
  const selectedMovieId = useMovieStore((state) => state.selectedMovieId);
  const selectMovie = useMovieStore((state) => state.selectMovie);
  const clearSelection = useMovieStore((state) => state.clearSelection);

  const selectedMovie = selectedMovieId
    ? movies.find((movie) => movie.id === selectedMovieId)
    : null;

  const handleMovieSelect = useCallback((id) => {
    selectMovie(id);
  }, [selectMovie]);

  const handleCloseDetail = useCallback(() => {
    clearSelection();
  }, [clearSelection]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && selectedMovieId) {
        handleCloseDetail();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedMovieId, handleCloseDetail]);

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        {selectedMovie ? (
          <MovieDetail movie={selectedMovie} onClose={handleCloseDetail} />
        ) : (
          <>
            <MovieForm />
            <section className="movie-list">
              <h2>🎬 Your Movie Collection</h2>
              <div className="movie-grid">
                {movies.length > 0 ? (
                  movies.map((movie) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      onSelect={handleMovieSelect}
                    />
                  ))
                ) : (
                  <p className="no-movies-message">No movies yet! Add one using the form above. 👆</p>
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;

