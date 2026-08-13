import React from 'react';
import './Hero.css';

/**
 * Hero/Header Component
 * 
 * Responsibilities:
 * 1. Landing presentation block of the portfolio website.
 * 2. Visual branding: Name, professional tagline, and an interactive developer graphic.
 * 3. Call to action buttons linking to contact form or downloading developer resume.
 * 
 * Interview Talking Points:
 * - Employs semantic CSS classes and standard HTML anchor scroll coordinates.
 * - Simple layout powered by CSS flexbox that automatically rearranges on mobile viewports.
 * - Features clean inline SVG artwork instead of standard image links, preventing load flickers or broken assets.
 */
const Hero = () => {
  // Mock function to simulate downloading a resume
  const handleDownloadResume = (e) => {
    e.preventDefault();
    alert("Simulating Resume Download! In production, this link will trigger a download of your actual PDF file.");
  };

  return (
    <section id="hero" className="hero-section animate-fade-in">
      {/* Decorative background glows */}
      <div className="glow-blur glow-primary"></div>
      <div className="glow-blur glow-secondary"></div>

      <div className="hero-content">
          <p className="hero-greeting">Hello, world! I'm</p>
          <h1 className="hero-name">Prasanth Paul</h1>
          <h2 className="hero-tagline">Full-Stack Software Engineer</h2>
          <p className="hero-description">
            I design and build clean, responsive, and high-performance web applications. 
            Focused on crafting interfaces that deliver exceptional user experiences while maintaining simple, scalable codebases under the hood.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Contact Me
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </a>
            <a href="#" className="btn btn-secondary" onClick={handleDownloadResume}>
              Download Resume
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </a>
          </div>
        </div>
    </section>
  );
};

export default Hero;
