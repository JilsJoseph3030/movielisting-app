import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails } from '../api/omdb';
import { FiArrowLeft, FiStar, FiCalendar, FiClock, FiGlobe, FiAward, FiUsers } from 'react-icons/fi';
import './MovieDetailPage.css';

interface MovieDetail {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  imdbRating: string;
  imdbVotes: string;
  Type: string;
  BoxOffice: string;
  Production: string;
}

export const MovieDetailPage = () => {
  const { imdbID } = useParams<{ imdbID: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDetails = async () => {
      if (!imdbID) return;
      setLoading(true);
      setError('');
      try {
        const data = await getMovieDetails(imdbID);
        if (data.Response === 'True') {
          setMovie(data);
        } else {
          setError(data.Error || 'Movie not found.');
        }
      } catch {
        setError('Failed to load movie details.');
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [imdbID]);

  if (loading) {
    return (
      <div className="detail-loading">
        <div className="spinner" />
        <p>Loading movie details…</p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="detail-error">
        <p className="error-title">⚠ {error || 'Something went wrong.'}</p>
        <button className="back-btn" onClick={() => navigate(-1)} id="back-from-error-btn">
          <FiArrowLeft /> Go Back
        </button>
      </div>
    );
  }

  const ratingValue = parseFloat(movie.imdbRating);
  const ratingColor =
    ratingValue >= 8 ? '#10b981' : ratingValue >= 6 ? '#f59e0b' : '#ef4444';
  const genres = movie.Genre.split(', ');

  return (
    <div className="detail-page">
      {/* Blurred poster background */}
      {movie.Poster && movie.Poster !== 'N/A' && (
        <div
          className="detail-bg"
          style={{ backgroundImage: `url(${movie.Poster})` }}
        />
      )}

      <div className="detail-container">
        <button className="back-btn" onClick={() => navigate(-1)} id="detail-back-btn">
          <FiArrowLeft size={16} />
          Back to search
        </button>

        <div className="detail-layout">
          {/* Poster */}
          <div className="detail-poster-wrap">
            {movie.Poster && movie.Poster !== 'N/A' ? (
              <img src={movie.Poster} alt={movie.Title} className="detail-poster" />
            ) : (
              <div className="detail-poster-placeholder">
                <span>🎬</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="detail-info">
            {/* Genres */}
            <div className="genre-tags">
              {genres.map((g) => (
                <span key={g} className="genre-tag">{g}</span>
              ))}
              {movie.Rated && movie.Rated !== 'N/A' && (
                <span className="rated-tag">{movie.Rated}</span>
              )}
            </div>

            <h1 className="detail-title">{movie.Title}</h1>

            {/* Stats row */}
            <div className="stats-row">
              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <div className="stat-pill" style={{ borderColor: ratingColor + '55', background: ratingColor + '15' }}>
                  <FiStar size={13} style={{ color: ratingColor }} />
                  <span style={{ color: ratingColor }}>{movie.imdbRating}</span>
                  <span className="stat-sub">/ 10</span>
                </div>
              )}
              {movie.Year && (
                <div className="stat-pill">
                  <FiCalendar size={13} />
                  <span>{movie.Year}</span>
                </div>
              )}
              {movie.Runtime && movie.Runtime !== 'N/A' && (
                <div className="stat-pill">
                  <FiClock size={13} />
                  <span>{movie.Runtime}</span>
                </div>
              )}
            </div>

            {/* IMDB votes */}
            {movie.imdbVotes && movie.imdbVotes !== 'N/A' && (
              <p className="votes-text">
                <FiUsers size={12} /> {movie.imdbVotes} votes on IMDb
              </p>
            )}

            {/* Plot */}
            {movie.Plot && movie.Plot !== 'N/A' && (
              <div className="detail-section">
                <h2 className="section-label">Synopsis</h2>
                <p className="plot-text">{movie.Plot}</p>
              </div>
            )}

            {/* Credits */}
            <div className="credits-grid">
              {movie.Director && movie.Director !== 'N/A' && (
                <div className="credit-item">
                  <span className="credit-label">Director</span>
                  <span className="credit-value">{movie.Director}</span>
                </div>
              )}
              {movie.Actors && movie.Actors !== 'N/A' && (
                <div className="credit-item">
                  <span className="credit-label">Cast</span>
                  <span className="credit-value">{movie.Actors}</span>
                </div>
              )}
              {movie.Writer && movie.Writer !== 'N/A' && (
                <div className="credit-item">
                  <span className="credit-label">Writer</span>
                  <span className="credit-value">{movie.Writer}</span>
                </div>
              )}
            </div>

            {/* Extra info */}
            <div className="extra-info">
              {movie.Language && movie.Language !== 'N/A' && (
                <div className="extra-item">
                  <FiGlobe size={13} />
                  <span>{movie.Language}</span>
                </div>
              )}
              {movie.Awards && movie.Awards !== 'N/A' && (
                <div className="extra-item awards">
                  <FiAward size={13} />
                  <span>{movie.Awards}</span>
                </div>
              )}
              {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                <div className="extra-item">
                  <span className="extra-label">Box Office:</span>
                  <span className="extra-money">{movie.BoxOffice}</span>
                </div>
              )}
            </div>

            {/* IMDB link */}
            <a
              href={`https://www.imdb.com/title/${imdbID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="imdb-btn"
              id="imdb-link-btn"
            >
              View on IMDb ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
