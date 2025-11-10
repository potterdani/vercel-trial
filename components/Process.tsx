
import React from 'react';

const Process: React.FC = () => {
  return (
    <section className="py-20 sm:py-32 px-4 md:px-8 bg-gray-50/50">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl mb-12 font-heading">Egy Tiszta, Világos Út</h2>
        <div className="grid md:grid-cols-3 gap-10 text-left">
          <div className="p-6 rounded-xl border border-gray-200 bg-white hover:shadow-lg transition duration-300">
            <span className="text-5xl font-extrabold text-[var(--color-accent)] font-heading mb-4 block">01</span>
            <h3 className="text-xl font-semibold mb-3 font-heading">Stratégiai Beszélgetés</h3>
            <p className="text-base text-gray-700 font-body">
              Egy mélyreható diagnosztikai hívás, ahol feltárjuk a jelenlegi blokkokat és azokat a rejtett "adókat", amiket a sikered fizetsz.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-gray-200 bg-white hover:shadow-lg transition duration-300">
            <span className="text-5xl font-extrabold text-[var(--color-accent)] font-heading mb-4 block">02</span>
            <h3 className="text-xl font-semibold mb-3 font-heading">Személyes Rendszer Felépítése</h3>
            <p className="text-base text-gray-700 font-body">
              Az elvek alapján felépítjük a te "Habityield" rendszeredet, ami minimalista, könnyen fenntartható és a te egyedi igényeidre van szabva.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-gray-200 bg-white hover:shadow-lg transition duration-300">
            <span className="text-5xl font-extrabold text-[var(--color-accent)] font-heading mb-4 block">03</span>
            <h3 className="text-xl font-semibold mb-3 font-heading">Folyamatos Támogatás</h3>
            <p className="text-base text-gray-700 font-body">
              A kezdeti lendület fenntartása érdekében rendszeres, célzott támogatást kapsz, hogy a rendszer beépüljön és stabilizálódjon.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
