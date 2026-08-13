import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';

/**
 * App Root Component
 * 
 * Responsibilities:
 * 1. Wraps the entire single-page application.
 * 2. Structures sections in the exact requested order (Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer).
 * 
 * Interview Talking Points:
 * - Single-page layout without external routing libraries, keeping bundle sizes tiny and performance high.
 * - Simple layout structure leveraging modular sub-components for high readability and testability.
 */
function App() {
  useScrollReveal();

  return (
    <div className="app-container">
      {/* Sticky Top Navbar */}
      <Navbar />

      {/* Main Single Page Sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Footer bar */}
      <Footer />
    </div>
  );
}

export default App;
