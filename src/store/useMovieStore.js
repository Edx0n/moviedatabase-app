import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialMovies = [
  {
    id: '1',
    title: 'Interstellar 🚀',
    director: 'Christopher Nolan',
    year: 2014,
    genre: 'Sci-Fi',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    poster: 'https://picsum.photos/seed/interstellar/300/450',
    reviews: [
      { rating: 5, comment: 'Mind-blowing visuals and story!', reviewer: 'Alice' },
      { rating: 4, comment: 'A bit complex but very rewarding.', reviewer: 'Bob' }
    ]
  },
  {
    id: '2',
    title: 'Pulp Fiction 🚬',
    director: 'Quentin Tarantino',
    year: 1994,
    genre: 'Crime',
    description: 'The lives of two mob hitmen, a boxer, a gangster\'s wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    poster: 'https://picsum.photos/seed/pulpfiction/300/450',
    reviews: [
      { rating: 5, comment: 'Iconic dialogue and unforgettable characters.', reviewer: 'Charlie' }
    ]
  },
  {
    id: '3',
    title: 'Spirited Away 👻',
    director: 'Hayao Miyazaki',
    year: 2001,
    genre: 'Animation',
    description: 'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.',
    poster: 'https://picsum.photos/seed/spiritedaway/300/450',
    reviews: [
      { rating: 5, comment: 'A masterpiece of animation and storytelling.', reviewer: 'David' },
      { rating: 4, comment: 'Beautiful and imaginative.', reviewer: 'Eve' }
    ]
  },
  {
    id: '4',
    title: 'Parasite 🏠',
    director: 'Bong Joon-ho',
    year: 2019,
    genre: 'Thriller',
    description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    poster: 'https://picsum.photos/seed/parasite/300/450',
    reviews: []
  }
];

export const useMovieStore = create(
  persist(
    (set) => ({
      movies: initialMovies,
      selectedMovieId: null,

      addMovie: (movie) =>
        set((state) => ({
          movies: [...state.movies, { ...movie, id: String(Date.now()), reviews: [] }],
        })),

      updateMovie: (updatedMovie) =>
        set((state) => ({
          movies: state.movies.map((movie) =>
            movie.id === updatedMovie.id ? updatedMovie : movie
          ),
        })),

      addReview: (movieId, review) =>
        set((state) => ({
          movies: state.movies.map((movie) =>
            movie.id === movieId
              ? { ...movie, reviews: [...movie.reviews, review] }
              : movie
          ),
        })),

      selectMovie: (id) => set({ selectedMovieId: id }),
      clearSelection: () => set({ selectedMovieId: null }),
    }),
    {
      name: 'movie-database-storage', // unique name
      getStorage: () => localStorage, // (optional) by default, 'localStorage' is used
    }
  )
);

