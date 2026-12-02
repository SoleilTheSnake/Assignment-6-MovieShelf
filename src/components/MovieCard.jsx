import { useState } from 'react';
import { isFavorite, toggleFavorite } from '../services/favoriteMovies';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const PLACEHOLDER = 'https://placehold.co/300x450/667eea/ffffff?text=No+Poster';

function MovieCard({ movie, onFavoriteChange }) {
  const [isFavorited, setIsFavorited] = useState(() => isFavorite(movie.id));

  const MoviePoster = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : PLACEHOLDER;

  const handleFavoriteClick = () => {
    const nowFavorite = toggleFavorite(movie);
    setIsFavorited(nowFavorite);
    if (onFavoriteChange) onFavoriteChange();
  };



  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img 
          src={MoviePoster} 
          alt={movie.title}
        />
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-details">
          <span className="movie-rating">⭐ {movie.vote_average}</span>
          <span className="movie-year">{movie.release_date.substring(0, 4)}</span>
        </div>
        <button className="favorite-button" onClick={handleFavoriteClick}>
          {isFavorited ? '❤️ Remove from Favorites' : '♡ Add to Favorites'}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;