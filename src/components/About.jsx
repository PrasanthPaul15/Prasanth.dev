import React from 'react';
import './About.css';

/**
 * About Component
 * 
 * Responsibilities:
 * 1. Introduces the developer's background, education, and career motivations.
 * 2. Displays structured cards highlights focus areas (clean code, user-centric, lifelong learning).
 * 
 * Interview Talking Points:
 * - Employs semantic HTML5 elements (`<section>`, `<article>`) for SEO web standards compliance.
 * - Simple CSS flex/grid layout providing perfect grid alignment.
 * - Structured metadata representation inside simple clean JSX structures.
 */
const About = () => {
  return (
    <section id="about" className="about-section">
      <h2 className="section-title reveal">About Me</h2>
      <p className="section-subtitle reveal">A brief introduction to my background, philosophy, and focus areas.</p>

      <div className="about-content reveal delay-1">
        {/* Bio Text Column */}
        <div className="about-bio">
          <h3>My Journey</h3>
          <p>
            I am a self-taught full-stack developer who loves translating complex problems into clean, intuitive, and performant web interfaces. 
            My passion for coding started with building simple web layouts and quickly evolved into developing scalable web architectures.
          </p>
          <p>
            I strongly believe in writing readable, maintainable code and continuously learning new paradigms. 
            Whether working on front-end layouts or building out secure API pathways, I prioritize performance, accessibility, and user-centric designs.
          </p>
          <p>
            When I am not coding, you can find me exploring open-source projects, writing technical guides, or experimenting with design compositions.
          </p>
        </div>

        {/* Highlights Cards Column */}
        <div className="about-highlights">
          <div className="about-card glass-card">
            <div className="about-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="highlight-icon">
                <code />
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
            </div>
            <h4>Clean Code</h4>
            <p>I write semantic, well-documented, and testable code that scales smoothly.</p>
          </div>

          <div className="about-card glass-card">
            <div className="about-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="highlight-icon">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </div>
            <h4>User Centric</h4>
            <p>I design fluid experiences that look beautiful on all screen sizes and platforms.</p>
          </div>

          <div className="about-card glass-card">
            <div className="about-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="highlight-icon">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
            </div>
            <h4>Continuous Growth</h4>
            <p>Always expanding my stack and researching modern front-end methodologies.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
