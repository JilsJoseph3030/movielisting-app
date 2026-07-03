import { Link } from 'react-router-dom';
import { FiFilm, FiSearch } from 'react-icons/fi';
import './Navbar.css';

export const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <div className="brand-icon">
            <FiFilm size={20} />
          </div>
          <span className="brand-name">CineSearch</span>
        </Link>
        <div className="navbar-tagline">Discover · Explore · Watch</div>
        <Link to="/" className="navbar-search-icon" aria-label="Search">
          <FiSearch size={20} />
        </Link>
      </div>
    </nav>
  );
};
