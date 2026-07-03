import { useState, useEffect } from 'react';
import { SearchBar } from '../components/SearchBar';
import { MovieCard } from '../components/MovieCard';
import { searchMovies } from '../api/omdb';
import { FiTrendingUp, FiAlertCircle } from 'react-icons/fi';
import './HomePage.css';

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
}

const DEFAULT_QUERIES = ['Marvel', 'Star Wars', 'Batman', 'Inception'];

export const HomePage = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [totalResults, setTotalResults] = useState(0);
  const [searched, setSearched] = useState(false);
  const [featured, setFeatured] = useState<Movie[]>([]);

  // Load featured movies on mount
  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const randomQuery = DEFAULT_QUERIES[Math.floor(Math.random() * DEFAULT_QUERIES.length)];
        const data = await searchMovies(randomQuery);
        if (data.Search) setFeatured(data.Search.slice(0, 8));
      } catch {
        // silently fail for featured
      }
    };
    loadFeatured();
  }, []);

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery) {
      setMovies([]);
      setSearched(false);
      setError('');
      setQuery('');
      return;
    }

    setQuery(searchQuery);
    setLoading(true);
    setError('');
    setSearched(true);
    setMovies([]);

    try {
      const data = await searchMovies(searchQuery);
      if (data.Response === 'True') {
        setMovies(data.Search || []);
        setTotalResults(parseInt(data.totalResults, 10));
      } else {
        setError(data.Error || 'No results found.');
        setMovies([]);
      }
    } catch {
      setError('Failed to fetch movies. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const showHero = !searched;
  const showResults = searched && !loading;

  return (
    <div className="homepage">
      {/* Hero */}
      {showHero && (
        <section className="hero-section">
          <div className="hero-bg">
            <div className="hero-orb orb-1" />
            <div className="hero-orb orb-2" />
          </div>
          <div className="hero-content">
            <div className="hero-badge">
              <FiTrendingUp size={13} />
              <span>Powered by OMDB</span>
            </div>
            <h1 className="hero-title">
              Find Your Next<br />
              <span className="gradient-text">Favorite Movie</span>
            </h1>
            <p className="hero-subtitle">
              Search millions of movies, TV series, and episodes. Get instant results from the world's largest film database.
            </p>
            <SearchBar onSearch={handleSearch} />
            <div className="quick-search">
              <span className="quick-label">Try:</span>
              {DEFAULT_QUERIES.map((q) => (
                <button
                  key={q}
                  className="quick-tag"
                  onClick={() => handleSearch(q)}
                  id={`quick-search-${q.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Compact search when results visible */}
      {searched && (
        <div className="compact-search-bar">
          <div className="compact-inner">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="state-center">
          <div className="spinner" />
          <p className="state-text">Searching for "{query}"…</p>
        </div>
      )}

      {/* Error */}
      {showResults && error && (
        <div className="state-center">
          <div className="error-icon">
            <FiAlertCircle size={32} />
          </div>
          <p className="state-title">No Results Found</p>
          <p className="state-text">{error}</p>
        </div>
      )}

      {/* Results */}
      {showResults && movies.length > 0 && (
        <section className="results-section">
          <div className="results-header">
            <h2 className="results-title">
              Results for <span className="query-text">"{query}"</span>
            </h2>
            <span className="results-count">{totalResults.toLocaleString()} found</span>
          </div>
          <div className="movie-grid" id="movie-results-grid">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                imdbID={movie.imdbID}
                title={movie.Title}
                year={movie.Year}
                poster={movie.Poster}
                type={movie.Type}
              />
            ))}
          </div>
        </section>
      )}

      {/* Featured (when on hero) */}
      {showHero && featured.length > 0 && (
        <section className="featured-section">
          <div className="section-header">
            <h2 className="section-title">
              <span className="gradient-text">Trending</span> Right Now
            </h2>
          </div>
          <div className="movie-grid" id="featured-movies-grid">
            {featured.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                imdbID={movie.imdbID}
                title={movie.Title}
                year={movie.Year}
                poster={movie.Poster}
                type={movie.Type}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
