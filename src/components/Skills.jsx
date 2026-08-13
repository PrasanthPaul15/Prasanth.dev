import React from 'react';
import './Skills.css';

/**
 * Skills Component
 * 
 * Responsibilities:
 * 1. Displays a structured grid of technical proficiencies.
 * 2. Groups skills logically into Frontend, Backend, and Development Tools categories.
 * 3. Standardizes badge presentation using inline SVGs for icon graphics.
 * 
 * Interview Talking Points:
 * - Keeps code clean and DRY (Don't Repeat Yourself) by organizing skills into configuration objects (arrays) and rendering them using `.map()`.
 * - Employs React keys (`key={idx}`) correctly on list items.
 * - Promotes scalability: to add a new skill, a developer simply adds an item to the data arrays.
 */
const Skills = () => {
  // Skill Categories Data Arrays
  const frontendSkills = [
    { name: 'HTML5', color: '#e34f26' },
    { name: 'CSS3', color: '#1572b6' },
    { name: 'JavaScript', color: '#f7df1e' },
    { name: 'React JS', color: '#61dafb' }
  ];

  const backendSkills = [
    { name: 'Node.js', color: '#339933' },
    { name: 'Express', color: '#ffffff' },
    { name: 'PostgreSQL', color: '#4169e1' },
    { name: 'MongoDB', color: '#47a248' }
  ];

  const toolsSkills = [
    { name: 'Git & GitHub', color: '#f05032' },
    { name: 'VS Code', color: '#007acc' },
    { name: 'Figma', color: '#f24e1e' },
    { name: 'Vercel', color: '#ffffff' }
  ];

  // Helper render function to keep main return block neat and tidy
  const renderSkillGroup = (title, skills) => (
    <div className="skills-group-card glass-card">
      <h3 className="skills-group-title">{title}</h3>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-item">
            {/* Render a custom abstract icon badge with the skill accent color */}
            <div className="skill-badge-dot" style={{ backgroundColor: skill.color }}></div>
            <span className="skill-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="skills" className="skills-section">
      <div className="glow-blur glow-primary" style={{ top: '30%', left: '70%' }}></div>
      <h2 className="section-title reveal">Technical Skills</h2>
      <p className="section-subtitle reveal">A comprehensive list of the technologies and tools I work with on a daily basis.</p>

      <div className="skills-layout reveal delay-1">
        {renderSkillGroup('Frontend Dev', frontendSkills)}
        {renderSkillGroup('Backend & DB', backendSkills)}
        {renderSkillGroup('Tools & Hosting', toolsSkills)}
      </div>
    </section>
  );
};

export default Skills;
