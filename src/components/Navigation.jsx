import React, { useState } from 'react';

const Navigation = ({ currentPage, setCurrentPage }) => {
  const [isGlitching, setIsGlitching] = useState(false);

  const pages = [
    { id: 'cover', label: 'COUV', color: 'bg-yellow-400', textColor: 'text-black' },
    { id: 'mode', label: 'MODE', color: 'bg-fuchsia-500', textColor: 'text-white' },
    { id: 'celebrity', label: 'PEOPLE', color: 'bg-red-600', textColor: 'text-white' },
    { id: 'astro', label: 'ASTRO', color: 'bg-purple-600', textColor: 'text-white' }
  ];

  // Effet glitch aléatoire
  React.useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 150);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="relative">
      {/* Bande supérieure ultra fine */}
      <div className="h-1 w-full bg-linear-to-r from-yellow-400 via-fuchsia-500 to-purple-600"></div>
      
      {/* Menu principal */}
      <div className="bg-black border-y-2 border-white relative">
        <div className="container mx-auto px-0">
          <div className="flex items-stretch h-20">
            {/* Logo destructuré */}
            <div className={`flex items-center px-6 border-r-2 border-white relative overflow-hidden ${isGlitching ? 'animate-pulse' : ''}`}>
              <div className="relative">
                <span className="font-headline text-4xl font-black text-white block -mb-3">VOIX</span>
                <span className="font-headline text-4xl font-black text-pink-600 block -mt-3 ml-4">BRUTE</span>
              </div>
            </div>

            {/* Pages navigation - disposition asymétrique */}
            <div className="flex-1 flex">
              {pages.map((page, index) => (
                <button
                  key={page.id}
                  onClick={() => setCurrentPage(page.id)}
                  className={`relative flex-1 flex items-center justify-center group transition-all duration-300
                    ${currentPage === page.id 
                      ? `${page.color} ${page.textColor} scale-105 z-10` 
                      : 'text-white hover:bg-zinc-900'}`}
                  style={{
                    transform: currentPage === page.id ? 'skewX(-5deg) scale(1.05)' : 'skewX(0)',
                    borderRight: index < pages.length - 1 ? '1px dashed rgba(255,255,255,0.2)' : 'none'
                  }}
                >
                  {/* Contenu asymétrique */}
                  <div className="relative">
                    <span className="block text-2xl font-black tracking-tighter">
                      {page.label}
                    </span>
                    <span className={`absolute -top-4 -right-6 text-lg opacity-50 group-hover:opacity-100 transition-opacity
                      ${currentPage === page.id ? 'opacity-100' : ''}`}>
                      {page.accent}
                    </span>
                    
                    {/* Micro-texte en dessous */}
                    <span className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 text-[0.5rem] font-mono text-gray-500 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                      {page.id === 'cover' && 'ÉDITION LIMITÉE'}
                      {page.id === 'mode' && 'TENDANCES 2000'}
                      {page.id === 'celebrity' && 'EXCLUSIF'}
                      {page.id === 'astro' && 'PRÉDICTIONS'}
                    </span>
                  </div>

                  {/* Effet de surbrillance au hover */}
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                </button>
              ))}

              {/* Élément inattendu - un compteur en temps réel */}
              <div className="flex items-center px-4 border-l-2 border-white bg-zinc-900">
                <div className="text-right">
                  <span className="text-[0.5rem] text-gray-500 block">EN DIRECT</span>
                  <span className="text-white font-mono text-sm font-bold">680K</span>
                  <span className="text-[0.5rem] text-gray-500 ml-1">LECT.</span>
                </div>
                <div className="ml-2 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bande défilante en bas (news ticker) */}
        <div className="border-t border-white overflow-hidden bg-zinc-900 py-1">
          <div className="animate-marquee whitespace-nowrap text-[0.6rem] font-mono text-white">
            <span className="mx-4">✦ BRITNEY SPEARS - LES IMAGES QUI CHOQUENT</span>
            <span className="mx-4">✦ MARY-KATE OLSEN - QUE DEVIENT-ELLE ?</span>
            <span className="mx-4">✦ CHRISTINA AGUILERA - SON RETOUR SURPRISE</span>
            <span className="mx-4">✦ HOROSCOPE EXCLUSIF - TA SEMAINE INTENSE</span>
          </div>
        </div>

        {/* Élément glitch aléatoire */}
        {isGlitching && (
          <div className="absolute inset-0 pointer-events-none bg-linear-to-r from-fuchsia-500/20 via-yellow-400/20 to-purple-600/20 mix-blend-overlay animate-pulse"></div>
        )}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </nav>
  );
};

export default Navigation;