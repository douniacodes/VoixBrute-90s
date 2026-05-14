import React from 'react';

const CoverPage = ({ setCurrentPage }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-2xl relative font-body">
      {/* Bannière supérieure */}
      <div className="bg-black text-white py-2 px-4 flex justify-between items-center text-xs font-bold">
        <span>MAGAZINE EN LIGNE GRATUIT • PARTAGE LIBRE</span>
        <span>DU 2 AU 9 MARS 2026 • N°01</span>
      </div>

      {/* Titre principal */}
      <div className="text-center py-6 border-b-2 border-black">
        <h1 className="font-headline text-8xl tracking-tighter text-pink-600">
          Voix Brute
        </h1>
        <p className="font-display text-sm uppercase tracking-widest mt-1">
          PEOPLE • VÉCU • MODE • CULTURE
        </p>
        {/* Bandeau audience */}
        <div className="bg-linear-to-r from-fuchsia-500 to-pink-700 text-white text-xs py-1 px-4 inline-block mx-auto mt-2 font-bold">
          + 680 000 LECTEURS • PLUS FORTE PROGRESSION
        </div>
      </div>

      {/* Contenu principal cover */}
      <div className="grid grid-cols-3 gap-0 p-4">
        {/* Colonne gauche - Titres */}
        <div className="pr-4 border-r-2 border-gray-300">
          <div className="mb-6">
            <div className="bg-linear-to-r from-yellow-300 to-yellow-500 text-black font-headline text-xl px-2 inline-block mb-2">
              EXCLUSIF
            </div>
            <h2 className="font-headline text-3xl font-bold leading-tight">
              ZENDAYA & TOM HOLLAND
            </h2>
            <p className="text-lg font-bold mt-1">
              Leur mariage révélé par le styliste de l'actrice, Law Roach !  INFO OU INTOX ?
            </p>
          </div>

          <div className="mb-6 mt-8">
            <h2 className="font-headline text-3xl font-bold">
              JOJO
            </h2>
            <p className="text-lg font-bold leading-tight">
              La chanteuse derrière le tube "Leave (Get Out)" ou "Too Little Too Late" travaille toujours aussi dur pour nous ! 
            </p>
          </div>

          <div className="mt-8 text-sm">
            <p className="font-bold">ÉGALEMENT CE NUMÉRO</p>
            <ul className="list-disc ml-4 mt-2 space-y-1">
              <li>L'incroyable destin de...</li>
              <li>Leur histoire d'amour secrète</li>
              <li>Les confidences de...</li>
            </ul>
          </div>
        </div>

        {/* Colonne centrale - Photo principale */}
        <div className="px-4 border-r-2 border-gray-300">
          <div className="relative">
            <div className="bg-gray-200 h-125 w-full border-2 border-black flex items-center justify-center">
              <img
                src="/BritneySpears.png"
                alt="Britney Spears"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Légende photo */}
            <div className="mt-2 bg-black text-white p-2 text-center text-sm font-bold">
              Les dernières vidéos postées sur le compte instagram de la star inquiètent ses fans. Que se passe-t-il vraiment ?
            </div>
          </div>
        </div>

        {/* Colonne droite - Titre principal */}
        <div className="pl-4">
          <div className="relative">
            <div className="bg-linear-to-r from-red-400 to-pink-600 text-white text-xs px-2 py-1 inline-block mb-2">
              Photos EXCLU
            </div>
            
            <h2 className="font-headline text-5xl font-bold leading-tight">
              Britney Spears
            </h2>
            
            <p className="text-3xl font-bold italic mt-2">
              Si seule, si instable...
            </p>
            
            <p className="text-sm mt-4">
              Les fans s'inquiètent...
            </p>

            {/* Bandeau rouge */}
            <div className="bg-red-500 text-white p-3 mt-6 text-center font-bold text-lg transform -rotate-2">
              SON CALVAIRE CONTINUE
            </div>

            {/* Petit encart bas */}
            <div className="border-2 border-black p-3 mt-10 text-center">
              <div className="bg-linear-to-r from-fuchsia-400 to-pink-600 text-white font-headline text-xl px-2 inline-block mb-2">
              MODE & BEAUTÉ
            </div>
            <p className="text-lg font-bold mt-1">
              Beauté et tendances printemps 1990 !
            </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bandeau inférieur */}
      <div className="border-t-2 border-black mt-4 p-3 flex justify-between items-center text-xs font-bold bg-gray-100">
        <div className="flex space-x-4">
          <span>MODE: Les tendances printemps</span>
          <span>BEAUTÉ: Nos astuces</span>
          <span>HOROSCOPE: Semaine intense</span>
        </div>
        <div className="bg-black text-white px-4 py-1">
          WWW.VOIXBRUTE.FR
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-center border-t-4 border-black p-4">
        <button 
          onClick={() => setCurrentPage('mode')}
          className="bg-black text-white px-8 py-3 font-bold text-lg hover:bg-gray-800 transition border-2 border-white"
        >
          FEUILLETER LE MAGAZINE →
        </button>
      </div>
    </div>
  );
};

export default CoverPage;