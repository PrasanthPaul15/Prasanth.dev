import React from 'react';
import './Experience.css';

/**
 * Experience Component
 * 
 * Responsibilities:
 * 1. Displays chronological professional and academic history.
 * 2. Visualizes key details: job titles/degrees, institution names, time periods, and major contributions.
 * 
 * Interview Talking Points:
 * - Structured data array processed through `.map()` for clean presentation loops.
 * - Flexbox column layout ensures vertical ordering.
 * - Demonstrates attention to hierarchy: clear layout separation between header tags, subheadings, and summary details.
 */
const Experience = () => {
  const historyData = [
    {
      role: 'Junior Frontend Developer',
      company: 'Tech Solutions Inc.',
      period: 'Jun 2025 - Present',
      description: 'Developing and optimizing reactive features on client dashboard portals. Implementing glassmorphic layouts, refactoring state structures, and reducing initial load time by 15%.',
      type: 'work'
    },
    {
      role: 'Full Stack Development Student',
      company: 'Coding Academy Bootcamp',
      period: 'Sep 2024 - Mar 2025',
      description: 'Graduated from an intensive software engineering program. Developed multiple SPA applications in React JS, created full REST APIs using Express/Node, and managed database setups in SQL/MongoDB.',
      type: 'education'
    },
    {
      role: 'B.S. in Computer Science',
      company: 'State University',
      period: 'Sep 2021 - Jun 2025',
      description: 'Gained solid academic foundation in Data Structures, Algorithm Complexity, Software Architecture, and Database Systems. Led team development of a mock online reservation app.',
      type: 'education'
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <h2 className="section-title reveal">Experience & Education</h2>
      <p className="section-subtitle reveal">A chronological journey of my professional background and academic qualifications.</p>

      <div className="timeline-container">
        {historyData.map((item, index) => (
          <div key={index} className="timeline-item reveal" style={{ transitionDelay: `${index * 0.15}s` }}>
            {/* Timeline indicator node */}
            <div className="timeline-marker">
              <div className="marker-dot"></div>
              <div className="marker-line"></div>
            </div>

            {/* Content card */}
            <div className="timeline-content-card glass-card">
              <span className="timeline-period">{item.period}</span>
              <h3 className="timeline-role">{item.role}</h3>
              <h4 className="timeline-company">
                {item.company} 
                <span className={`badge timeline-type-badge ${item.type === 'work' ? 'work-badge' : 'edu-badge'}`}>
                  {item.type === 'work' ? 'Work' : 'Education'}
                </span>
              </h4>
              <p className="timeline-description">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
