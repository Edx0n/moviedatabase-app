import React, { useState, useEffect } from 'react';
import { useMovieStore } from '../useMovieStore';

export function MovieDetail({ movie, onClose }) {
  const addReview = useMovieStore((state) => state.addReview);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewer, setReviewer] = useState('');

  const handleAddReview = (e) => {
    e.preventDefault();
    if (comment.trim() && reviewer.trim()) {
      addReview(movie.id, { rating, comment, reviewer });
      setComment('');
      setReviewer('');
      setRating(5);
    } else {
      alert('Please provide a comment and your name for the review.');
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="movie-detail-container">
      <button className="close-detail-btn" onClick={onClose} aria-label="Close movie details (Escape)">✖</button>
      <div className="movie-detail-header">
        <img src={movie.poster} alt={`${movie.title} Poster`} className="movie-detail-poster" />
        <div className="movie-detail-info">
          <h2>{movie.title}</h2>
          <p><strong>Director:</strong> {movie.director}</p>
          <p><strong>Year:</strong> {movie.year}</p>
          <p><strong>Genre:</strong> {movie.genre}</p>
          <p>{movie.description}</p>
        </div>
      </div>

      <section className="movie-reviews">
        <h3>Reviews ({movie.reviews.length})</h3>
        {movie.reviews.length > 0 ? (
          <div className="reviews-list">
            {movie.reviews.map((review, index) => (
              <div key={index} className="review-item">
                <p><strong>Rating:</strong> {'⭐'.repeat(review.rating)}</p>
                <p>"{review.comment}"</p>
                <p className="review-reviewer">- {review.reviewer}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-reviews">No reviews yet. Be the first to add one!</p>
        )}

        <form onSubmit={handleAddReview} className="review-form form-container">
          <h4>Add a Review</h4>
          <div className="form-group">
            <label htmlFor="review-rating">Rating:</label>
            <select id="review-rating" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>{num} Star{num > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="review-comment">Comment:</label>
            <textarea
              id="review-comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Enter your thoughts on the movie..."
              required
            ></textarea>
          </div>
          <div className="form-group">
            <label htmlFor="review-reviewer">Your Name:</label>
            <input
              type="text"
              id="review-reviewer"
              value={reviewer}
              onChange={(e) => setReviewer(e.target.value)}
              placeholder="Your Name"
              required
            />
          </div>
          <button type="submit" className="submit-btn">Submit Review</button>
        </form>
      </section>
    </div>
  );
}

