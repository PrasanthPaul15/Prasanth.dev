import React from 'react';
import './Projects.css';

/**
 * Projects Component
 * 
 * Responsibilities:
 * 1. Presents a showcase grid of 3-4 developer projects.
 * 2. Visualizes key metadata for each project: Title, description, tags, source repo, and live link.
 * 
 * Interview Talking Points:
 * - Structured project data stored in an array of objects to facilitate clean React loops.
 * - Double nested `.map()` loops: outer loop renders project cards, inner loop maps tech badges.
 * - Responsive Grid handles columns shifts seamlessly.
 */
const Projects = () => {
  // Data set of projects
  const projectsData = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured shopping dashboard containing user authentication, search filters, cart management, and stripe checkout integration.',
      tags: ['React', 'Node.js', 'Express', 'MongoDB'],
      githubLink: 'https://github.com',
      liveLink: 'https://example.com'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative board app featuring drag-and-drop tasks, task status categories, priority levels, and real-time state sync.',
      tags: ['React', 'Context API', 'CSS Grid', 'LocalStorage'],
      githubLink: 'https://github.com',
      liveLink: 'https://example.com'
    },
    {
      title: 'Real-Time Chat Portal',
      description: 'A clean messaging web application powered by WebSockets. Supports direct messages, room creation, and user active presence logs.',
      tags: ['React', 'WebSockets', 'Express', 'CSS Modules'],
      githubLink: 'https://github.com',
      liveLink: 'https://example.com'
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="glow-blur glow-secondary" style={{ top: '60%', left: '-10%' }}></div>
      <h2 className="section-title reveal">My Projects</h2>
      <p className="section-subtitle reveal">A showcase of my recent work, highlighting design implementations and technology integrations.</p>

      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <article key={index} className="project-card glass-card reveal">
            
            {/* Image Thumbnail Area */}
            <div className="project-card-image">
              {/* Dynamic Gradient Placeholder */}
              <div className="project-image-placeholder">
                 <span className="project-image-text">{project.title.charAt(0)}</span>
              </div>
              
              {/* Hover Overlay with links */}
              <div className="project-links-overlay">
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository" title="View Source Code" className="icon-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="link-icon">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" aria-label="Live Demo" title="View Live Demo" className="icon-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="link-icon">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              </div>
            </div>

            {/* Text Content Area */}
            <div className="project-card-content">
              <div className="project-card-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>

              <div className="project-card-footer">
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="badge project-tag-badge">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
