import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCalendar } from 'react-icons/fi';
import './MovieCard.css';

interface MovieCardProps {
  title: string;
  year: string;
  poster: string;
  imdbID: string;
  type?: string;
}

export const MovieCard: React.FC<MovieCardProps> = ({ title, year, poster, imdbID, type }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/movie/${imdbID}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') handleClick();
  };

  return (
    <div
      className="movie-card"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`${title} (${year})`}
    >
      <div className="poster-wrapper">
        {poster && poster !== 'N/A' ? (
          <img src={poster} alt={`${title} poster`} className="poster" loading="lazy" />
        ) : (
          <div className="poster placeholder">
            <span className="placeholder-icon">🎬</span>
            <span className="placeholder-text">No Image</span>
          </div>
        )}
        <div className="card-overlay">
          <div className="overlay-content">
            <span className="view-details">View Details →</span>
          </div>
        </div>
        {type && <div className="type-badge">{type}</div>}
      </div>
      <div className="card-info">
        <h3 className="card-title">{title}</h3>
        <div className="card-meta">
          <span className="card-year">
            <FiCalendar size={12} />
            {year}
          </span>
        </div>
      </div>
    </div>
  );
};
