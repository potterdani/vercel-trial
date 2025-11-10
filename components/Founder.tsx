
import React from 'react';

const Founder: React.FC = () => {
  return (
    <section className="py-20 sm:py-32 px-4 md:px-8 bg-[var(--color-bg-light)]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="w-full h-96 md:h-[500px] rounded-xl overflow-hidden shadow-lg bg-gray-300 flex items-center justify-center">
           <span className="text-xl text-gray-600 font-heading">Alapító Fotó Helye (Stratégikus, Empatikus)</span>
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-3xl sm:text-5xl mb-6 font-heading">A Szűrő, Nem Pedig a Hangszóró</h2>
          <p className="text-xl mb-4 opacity-80 font-body">
            Mindenhol hatalmas a zaj: új könyvek, divatos trendek, bio-hackek. De az időd a legdrágább.
          </p>
          <p className="text-xl font-body">
            Én elvégeztem a szűrést. Az elmúlt évtizedben én voltam az, aki a nagyító alá tette a teljesítményt, a fókuszt, és a regenerációt. A filozófia, hogy "Zoom In / Zoom Out", arról szól, hogy én adom a szűrőt, hogy neked már ne kelljen a hangszórókat hallgatnod. Így csak a te életedre szabott, működő elvek maradnak.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Founder;
