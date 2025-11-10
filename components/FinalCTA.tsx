
import React from 'react';
import CalendarIcon from './icons/CalendarIcon';
import CheckIcon from './icons/CheckIcon';

const FinalCTA: React.FC = () => {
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
    <section id="cta-final" className="bg-[var(--color-bg-dark)] text-[var(--color-text-light)] py-20 sm:py-28 px-4 md:px-8 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-5xl mb-6 font-heading">Az Első Lépés a Fenntartható Csúcsteljesítmény Felé</h2>
        <p className="text-xl mb-10 opacity-90 font-body">
          Foglalj le egy ingyenes, 45 perces, kötelezettség nélküli "Stratégiai Hívást." Itt nincs semmiféle sales nyomás, csak tiszta, akcióra kész stratégia.
        </p>
        <div className="inline-block text-left mb-12">
            <ul className="text-lg space-y-3 opacity-95">
              <li className="flex items-start">
                <CheckIcon className="w-6 h-6 mr-3 text-[var(--color-accent)] flex-shrink-0 mt-1" />
                Tiszta kép a jelenlegi blokkokról.
              </li>
              <li className="flex items-start">
                <CheckIcon className="w-6 h-6 mr-3 text-[var(--color-accent)] flex-shrink-0 mt-1" />
                Személyre szabott táplálkozási és mozgásterv.
              </li>
              <li className="flex items-start">
                <CheckIcon className="w-6 h-6 mr-3 text-[var(--color-accent)] flex-shrink-0 mt-1" />
                Egy fenntartható rendszer vázlata.
              </li>
            </ul>
        </div>
        <div>
            <a
            id="final-cta"
            href="#booking-widget"
            onClick={handleScrollToBooking}
            className="cta-button inline-flex items-center justify-center py-5 px-12 rounded-xl text-[var(--color-text-dark)] font-extrabold text-lg sm:text-xl uppercase tracking-wider shadow-2xl space-x-3"
            >
            <CalendarIcon className="w-6 h-6" />
            <span>Kérem a Személyes Stratégiámat!</span>
            </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;