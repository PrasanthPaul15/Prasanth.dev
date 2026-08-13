import React, { useState } from 'react';
import './Navbar.css';

/**
 * Navbar Component
 * 
 * Responsibilities:
 * 1. Sticky navigation header that stays at the top of the viewport.
 * 2. Mobile-responsive menu using a simple toggling hamburger icon.
 * 3. Smooth scrolling navigation links pointing to respective section IDs (App.jsx).
 * 
 * Interview Talking Points:
 * - Uses functional components with `useState` hook for toggling the mobile menu.
 * - Simple state control changes the CSS class, triggering smooth slide/fade animations.
 * - Completely dependency-free: custom SVG icons coded inline for absolute control and zero bundle bloat.
 */
const Navbar = () => {
  // state hook to toggle mobile drawer visibility
  const [menuActive, setMenuActive] = useState(false);

  // function to close the menu when a link is clicked
  const handleLinkClick = () => {
    setMenuActive(false);
  };

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Brand Logo */}
        <a href="#hero" className="navbar-logo" onClick={handleLinkClick}>
          <span>Prasanth</span>.Dev
        </a>

        {/* Desktop & Mobile Drawer Nav */}
        <nav className={`nav-menu ${menuActive ? 'active' : ''}`}>
          <a href="#hero" className="nav-link" onClick={handleLinkClick}>Home</a>
          <a href="#about" className="nav-link" onClick={handleLinkClick}>About</a>
          <a href="#skills" className="nav-link" onClick={handleLinkClick}>Skills</a>
          <a href="#projects" className="nav-link" onClick={handleLinkClick}>Projects</a>
          <a href="#experience" className="nav-link" onClick={handleLinkClick}>Experience</a>
          <a href="#contact" className="nav-link" onClick={handleLinkClick}>Contact</a>
        </nav>

        {/* Hamburger Menu Toggle Button */}
        <button 
          className={`hamburger-btn ${menuActive ? 'active' : ''}`}
          onClick={() => setMenuActive(!menuActive)}
          aria-label="Toggle menu"
          aria-expanded={menuActive}
        >
          {/* Render active close (X) SVG or hamburger (three bars) SVG depending on state */}
          {menuActive ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
