import React from 'react';

const ModeBeaute = ({ setCurrentPage }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-2xl">
      <div className="bg-black text-white py-2 px-4 text-xs font-bold">
        VOIX BRUTE • MODE • BEAUTÉ • TENDANCES
      </div>

      <div className="p-6">
        <h2 className="font-headline text-5xl mb-6 border-b-2 border-black pb-2">MODE & BEAUTÉ</h2>
        
        <div className="grid grid-cols-2 gap-8">
          {/* Mode */}
          <div>
            <h3 className="font-headline text-3xl text-fuchsia-600 mb-4">TENDANCES PRINTEMPS</h3>
            <div className="h-64 bg-gray-200 border-2 border-black mb-4">
              <img src="/Jeans90s.jpg" alt="Mode 90s" className="w-full h-full object-cover object-[0%_10%]" />
            </div>
            <p className="font-bold">Les pièces à shopper absolument</p>
            <ul className="list-disc ml-4 mt-2">
              <li>Le jean bleu clair</li>
              <li>La veste oversize</li>
              <li>Le sac banane</li>
            </ul>
          </div>

          {/* Beauté */}
          <div>
            <h3 className="font-headline text-3xl text-violet-600 mb-4">BEAUTÉ 90s</h3>
            <div className="h-64 bg-gray-200 border-2 border-black mb-4">
              <img src="/meganfox.jpg" alt="Make-up 90s" className="w-full h-full object-cover object-[0%_35%]" />
            </div>
            <p className="font-bold">Le make-up qui fait son grand retour</p>
            <ul className="list-disc ml-4 mt-2">
              <li>Gloss ultra glossy</li>
              <li>Fard à paupières bleu</li>
              <li>Blush rose clair</li>
            </ul>
          </div>
        </div>

        <div className="flex justify-between mt-8 border-t-2 border-black pt-4">
          <button onClick={() => setCurrentPage('cover')} className="font-bold">← COUVERTURE</button>
          <button onClick={() => setCurrentPage('celebrity')} className="font-bold bg-black text-white px-4 py-2">PEOPLE →</button>
        </div>
      </div>
    </div>
  );
};

export default ModeBeaute;