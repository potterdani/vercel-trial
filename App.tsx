
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Process from './components/Process';
import Founder from './components/Founder';
import FinalCTA from './components/FinalCTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-[var(--color-bg-light)]">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Process />
        <Founder />
        <FinalCTA />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;
