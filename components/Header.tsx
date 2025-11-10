
import React, { useState, useEffect, useRef } from 'react';

const Header: React.FC = () => {
  // Start with the button hidden, assuming a CTA is visible on load. Prevents "pop".
  const [isTargetVisible, setIsTargetVisible] = useState(true);
  const visibleTargetsRef = useRef(new Set());

  useEffect(() => {
    // Delay execution to ensure target elements and header are mounted and have dimensions.
    const timer = setTimeout(() => {
      const targets = document.querySelectorAll('#hero-cta, #final-cta, #booking-widget');
      const headerEl = document.querySelector('header');
      
      if (targets.length === 0 || !headerEl) return;
      
      const headerHeight = headerEl.offsetHeight;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            // A target is considered "visible" if it's 100% inside the intersection area.
            if (entry.intersectionRatio >= 1) {
              visibleTargetsRef.current.add(entry.target);
            } else {
              visibleTargetsRef.current.delete(entry.target);
            }
          });
          // If the set has any targets, it means at least one is fully visible.
          setIsTargetVisible(visibleTargetsRef.current.size > 0);
        },
        {
          root: null, // viewport
          // Shrink the viewport from the top by the header's height.
          rootMargin: `-${headerHeight}px 0px 0px 0px`,
          // This threshold is key: it triggers exactly when an element
          // becomes 100% visible or stops being 100% visible.
          threshold: 1.0,
        }
      );

      targets.forEach(target => observer.observe(target));

      return () => {
        targets.forEach(target => observer.unobserve(target));
      };
    }, 100);

    return () => clearTimeout(timer);
  }, []);
  
  const handleScrollToBooking = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const widgetWrapper = document.getElementById('booking-widget');
    const header = document.querySelector('header');
    if (!widgetWrapper || !header) return;

    const headerHeight = header.offsetHeight;
    const elementHeight = widgetWrapper.offsetHeight;
    const viewportHeight = window.innerHeight;

    // Calculate the available space in the viewport below the header
    const availableSpace = viewportHeight - headerHeight;
    
    // Calculate the desired top position for the widget to be centered
    // It should be the header height + half of the leftover space
    const desiredTopInViewport = headerHeight + (availableSpace - elementHeight) / 2;

    // Calculate how much to scroll
    const widgetTopAbsolute = widgetWrapper.getBoundingClientRect().top + window.scrollY;
    const targetScrollY = widgetTopAbsolute - desiredTopInViewport;

    window.scrollTo({
        top: targetScrollY,
        behavior: 'smooth'
    });
  };

  return (
    <header className="w-full py-4 px-4 md:px-8 fixed top-0 z-50 bg-gray-100/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <span className="text-xl font-bold font-heading tracking-wider text-[var(--color-accent)]">
          Habityield.
        </span>
        <a
          href="#booking-widget"
          onClick={handleScrollToBooking}
          className={`py-2 px-5 rounded-full bg-[var(--color-grad-1)] text-[var(--color-text-dark)] font-bold text-xs uppercase tracking-wider transition-opacity duration-500 hover:opacity-80 ${isTargetVisible ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        >
          IDŐPONTFOGLALÁS
        </a>
      </div>
    </header>
  );
};

export default Header;