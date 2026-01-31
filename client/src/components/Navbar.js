import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="logo" onClick={closeMenu}>
            🌿 Wisata Merauke
          </Link>
          
          {/* Hamburger Menu Button */}
          <button 
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Navigation Links */}
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><Link to="/" onClick={closeMenu}>Dashboard</Link></li>
            <li><Link to="/wisata" onClick={closeMenu}>Wisata</Link></li>
            <li><Link to="/penginapan" onClick={closeMenu}>Penginapan</Link></li>
            <li><Link to="/kuliner" onClick={closeMenu}>Kuliner</Link></li>
            <li><Link to="/budaya" onClick={closeMenu}>Budaya Lokal</Link></li>
            <li><Link to="/cagar-budaya" onClick={closeMenu}>Cagar Budaya</Link></li>
            <li><Link to="/peta" onClick={closeMenu}>Peta Lokasi</Link></li>
          </ul>

          {/* Overlay untuk mobile */}
          {isMenuOpen && <div className="nav-overlay active" onClick={closeMenu}></div>}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;