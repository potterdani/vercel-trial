
import React from 'react';
import ChevronDownIcon from './icons/ChevronDownIcon';

interface FaqItemProps {
  question: string;
  children: React.ReactNode;
}

const FaqItem: React.FC<FaqItemProps> = ({ question, children }) => {
  return (
    <details className="border-b border-gray-200 py-4 group">
      <summary className="flex justify-between items-center text-xl font-semibold font-heading cursor-pointer list-none">
        {question}
        <ChevronDownIcon className="w-5 h-5 transition-transform duration-300 transform group-open:rotate-180 text-[var(--color-accent)]" />
      </summary>
      <div className="mt-4 pb-2 text-lg text-gray-700 font-body">
        {children}
      </div>
    </details>
  );
};

const FAQ: React.FC = () => {
  return (
    <section className="py-20 sm:py-32 px-4 md:px-8 bg-[var(--color-bg-light)]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-5xl mb-12 text-center font-heading">Gyakran Ismételt Kérdések</h2>
        <div className="space-y-6">
          <FaqItem question="Nincs erre időm.">
            <p>Pontosan ezért van szükséged rá. A rendszer nem időt vesz el, hanem visszaadja azt, amit a felesleges döntéshozatalra, stresszre és káoszra pazarolsz. A célunk, hogy kevesebb dologgal többet érj el, így felszabadítva a mentális kapacitásodat.</p>
          </FaqItem>
          <FaqItem question="Mi van, ha nem működik?">
            <p>Ez nem egy dobozos program. A Habityield arról szól, hogy megtaláljuk, ami a TE életedben hosszú távon működik. A folyamatos támogatás és finomhangolás biztosítja, hogy a rendszer ellenálljon az élet változásainak.</p>
          </FaqItem>
          <FaqItem question="Miben más ez, mint egy online edzésterv?">
            <p>Ez a szolgáltatás a gondolkodásmódról, a fókuszról, a döntéshozatalról és a regenerációról szól, nem pedig a súlyok emeléséről. Mi az alapvető rendszert építjük fel, ami lehetővé teszi, hogy minden más (beleértve az edzést) a helyére kerüljön. Ez a stratégiai szintű optimalizáció.</p>
          </FaqItem>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
