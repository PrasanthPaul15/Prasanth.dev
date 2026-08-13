import { useEffect } from 'react';

/**
 * Custom hook to trigger scroll animations.
 * It finds all elements with the class 'reveal' and adds the 'active' class
 * when they scroll into the viewport using the Intersection Observer API.
 */
export const useScrollReveal = () => {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Optional: Stop observing once revealed so it doesn't animate out and in again
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Find all elements with the .reveal class and observe them
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      // Cleanup observer on unmount
      revealElements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []); // Empty dependency array means this runs once after initial render
};
