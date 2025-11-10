import React, { useEffect, useState } from 'react';
import CalendarIcon from './icons/CalendarIcon';

const Hero: React.FC = () => {
  const [isCalendlyInitialView, setIsCalendlyInitialView] = useState(true);
  const [screenFitHeight, setScreenFitHeight] = useState('80vh'); // A sensible default

  useEffect(() => {
    // Calculate the screen-fit height once the header is mounted
    const header = document.querySelector('header');
    if (header) {
      const headerHeight = header.offsetHeight;
      const margin = 32; // 16px top, 16px bottom
      setScreenFitHeight(`calc(100vh - ${headerHeight}px - ${margin}px)`);
    }

    // Dynamically load the Calendly script to prevent race conditions
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    // Listen for Calendly events to transition between states
    const handleCalendlyEvent = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      
      // When user proceeds from the first step, switch the view state
      if (e.data.event && e.data.event === 'calendly.date_and_time_submitted') {
        setIsCalendlyInitialView(false);
      }
    };

    window.addEventListener('message', handleCalendlyEvent);

    // Cleanup script and event listener on component unmount
    return () => {
      // Check if the script is still in the body before removing
      if (script.parentNode) {
        document.body.removeChild(script);
      }
      window.removeEventListener('message', handleCalendlyEvent);
    };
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
    <section className="pt-24 md:pt-32 pb-16 px-4 md:px-8 hero-background-gradient overflow-hidden">
      <div className="max-w-6xl mx-auto w-full z-10">
        <div className="flex flex-col md:grid md:grid-cols-12 gap-x-12 items-center">

          {/* Block 1: Headline */}
          <div className="md:col-span-7 text-center md:text-left order-1">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl mb-6 font-heading font-extrabold tracking-tight text-[var(--color-text-dark)]">
              A rendszer, ami a háttérből támogat és elvezet a fenntartható csúcsteljesítményhez.
            </h1>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-body font-normal text-gray-700">
              Szabadíts fel mentális energiát arra, ami igazán számít. Hogy ne csak túléld, hanem valóban megéld a mindennapokat.
            </h2>
          </div>

          {/* Block 2: CTA button */}
          <div className="text-center mt-8 md:mt-0 order-2 md:order-3 md:col-span-12 md:mt-16 w-full">
            <p className="mb-6 text-xl text-gray-700 max-w-3xl mx-auto font-body">
              Készen állsz arra, hogy a belső rendszereidet a legmagasabb szintre optimalizáld?
            </p>
            <a
              id="hero-cta"
              href="#booking-widget"
              onClick={handleScrollToBooking}
              className="cta-button inline-flex items-center justify-center py-5 px-12 rounded-xl text-[var(--color-text-dark)] font-extrabold text-lg sm:text-xl uppercase tracking-wider shadow-2xl space-x-3"
            >
              <CalendarIcon className="w-6 h-6" />
              <span>Kérem a Személyes Stratégiámat!</span>
            </a>
            <p className="mt-4 text-sm text-gray-500 font-body">Ingyenes, 45 perces, kötelezettség nélküli hívás.</p>
          </div>
          
          {/* Block 3: Testimonials */}
          <div className="w-full order-3 md:order-4 md:col-span-12 mt-12 md:mt-20">
              <p className="text-lg text-gray-700 font-semibold mb-4 text-center font-heading">Akik már használják:</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-sm mx-auto md:max-w-full">
                <img src="https://i.imgur.com/3wkMY5Z.png" alt="Google vélemény 1" className="w-full h-auto rounded-lg shadow-md" />
                <img src="https://placehold.co/400x100/EEEEEE/333333?text=Review+2" alt="Google vélemény 2" className="w-full h-auto rounded-lg shadow-md" />
                <img src="https://placehold.co/400x100/EEEEEE/333333?text=Review+3" alt="Google vélemény 3" className="w-full h-auto rounded-lg shadow-md" />
              </div>
          </div>

          {/* Block 4: Booking Widget */}
          <div id="booking-widget" className="w-full mt-12 md:mt-0 order-4 md:order-2 md:col-span-5">
            <div className="gradient-border-animated max-w-md mx-auto md:max-w-full md:mx-0">
              <div 
                  className="bg-white rounded-2xl transition-all duration-500 ease-in-out"
                  style={{ 
                      height: isCalendlyInitialView ? '600px' : screenFitHeight,
                      overflowY: isCalendlyInitialView ? 'hidden' : 'auto', // Hide scroll on first view, show on others
                  }}
              >
                  <div
                      className="calendly-inline-widget"
                      data-url="https://calendly.com/dani-fazekas8/30min?hide_event_type_details=1&hide_gdpr_banner=1&background_color=f5f5f5&text_color=444444&primary_color=5d6a5e&embed_domain=1&embed_type=Inline"
                      style={{
                          minWidth: '320px',
                          height: isCalendlyInitialView ? '600px' : '1200px', // Match container for initial view, expand for scrolling on details view
                      }}
                  ></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;