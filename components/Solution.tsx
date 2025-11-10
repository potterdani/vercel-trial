
import React from 'react';
import CheckIcon from './icons/CheckIcon';
import CrossIcon from './icons/CrossIcon';

const Solution: React.FC = () => {
  return (
    <section className="py-20 sm:py-32 px-4 md:px-8 bg-[var(--color-bg-light)]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-5xl mb-6 text-center font-heading">A Válasz: Egy Okosabb Rendszer</h2>
        <p className="text-xl mb-16 text-center max-w-3xl mx-auto opacity-80 font-body">
          A Habityield filozófia egy alapvető "upgrade", amely elmozdul az akaraterőről egy intelligens, automatizált rendszer felé, amelynek célja a kognitív terhelés csökkentése.
        </p>
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          <div className="p-8 border-4 border-dashed border-gray-400 rounded-xl bg-gray-50/50">
            <h3 className="text-2xl font-bold mb-6 text-gray-600 font-heading">A Régi Út</h3>
            <ul className="space-y-4 text-lg list-none p-0">
              <li className="flex items-start">
                <CrossIcon className="w-6 h-6 mr-3 text-gray-500 flex-shrink-0 mt-1" />
                <span className="font-body">Teljesen az Akaraterőre támaszkodik.</span>
              </li>
              <li className="flex items-start">
                <CrossIcon className="w-6 h-6 mr-3 text-gray-500 flex-shrink-0 mt-1" />
                <span className="font-body">Komplexitást ad a már így is túlterhelt naphoz.</span>
              </li>
              <li className="flex items-start">
                <CrossIcon className="w-6 h-6 mr-3 text-gray-500 flex-shrink-0 mt-1" />
                <span className="font-body">Csak rövid távú "tűzoltás".</span>
              </li>
            </ul>
          </div>
          <div className="p-8 border-4 border-[var(--color-accent)] rounded-xl bg-white shadow-xl">
            <h3 className="text-2xl font-bold mb-6 gradient-text font-heading">A Habityield Út</h3>
            <ul className="space-y-4 text-lg list-none p-0">
              <li className="flex items-start">
                <CheckIcon className="w-6 h-6 mr-3 text-[var(--color-accent)] flex-shrink-0 mt-1" />
                <span className="font-body">Intelligens Rendszert Épít.</span>
              </li>
              <li className="flex items-start">
                <CheckIcon className="w-6 h-6 mr-3 text-[var(--color-accent)] flex-shrink-0 mt-1" />
                <span className="font-body">Jelentősen csökkenti a Kognitív Terhelést.</span>
              </li>
              <li className="flex items-start">
                <CheckIcon className="w-6 h-6 mr-3 text-[var(--color-accent)] flex-shrink-0 mt-1" />
                <span className="font-body">Hosszú távú, fenntartható teljesítményt garantál.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
