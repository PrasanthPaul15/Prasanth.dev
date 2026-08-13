import React, { useState } from 'react';
import './Contact.css';

/**
 * Contact Component
 * 
 * Responsibilities:
 * 1. Collects visitor queries through a controlled input form (Name, Email, Message).
 * 2. Manages submission workflow states: idle, loading, success, and error.
 * 3. Simulates network requests using timer delays for polished UI representation.
 * 
 * Interview Talking Points:
 * - Employs controlled inputs: form elements derive their value from React state (`formData`), updated on change.
 * - Single handler function `handleInputChange` handles updates dynamically using JavaScript brackets `[name]: value`.
 * - User feedback states (loading spinner, success dialog) are handled directly in JSX using conditional rendering.
 */
const Contact = () => {
  // Controlled form inputs state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // State to track network submission stages
  const [status, setStatus] = useState('idle'); // idle | loading | success

  // Single handler for all input updates
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill out all fields.");
      return;
    }

    setStatus('loading');

    // Simulate an API call to a backend server
    setTimeout(() => {
      setStatus('success');
      // Reset input fields
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title reveal">Get In Touch</h2>
      <p className="section-subtitle reveal">Have an interesting project proposal or just want to chat? Drop a line below!</p>

      <div className="contact-container reveal delay-1">
        {/* Contact Form card wrapper */}
        <div className="contact-card glass-card">
          {status === 'success' ? (
            <div className="contact-success-state">
              <div className="success-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="success-icon">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for reaching out. Prasanth will get back to you as soon as possible.</p>
              <button className="btn btn-primary" onClick={() => setStatus('idle')}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Smith"
                  required
                  disabled={status === 'loading'}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john.smith@example.com"
                  required
                  disabled={status === 'loading'}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Hi Prasanth, I would love to talk about..."
                  rows="5"
                  required
                  disabled={status === 'loading'}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-submit" disabled={status === 'loading'}>
                {status === 'loading' ? (
                  <>
                    Sending...
                    <div className="loader"></div>
                  </>
                ) : (
                  <>
                    Send Message
                    <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Fallback Direct Contact Info */}
        <div className="contact-alternative">
          <h3>Alternative Contact</h3>
          <p>Prefer writing directly? Feel free to reach out via email or connect with me on social platforms.</p>
          
          <a href="mailto:prasanth.paul@example.com" className="alternative-email-link">
            {/* Mail Icon */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mail-icon">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            prasanth.paul@example.com
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
