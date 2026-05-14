import React from 'react';

const CelebrityPage = ({ setCurrentPage }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-2xl relative font-body">
      {/* Bannière supérieure */}
      <div className="bg-black text-white py-2 px-4 flex justify-between items-center text-xs font-bold">
        <span>MAGAZINE GRATUIT • DISTRIBUTION LIBRE</span>
        <span>DU 10 AU 16 MAI 2024 • N°45 • PAGES 12-15</span>
      </div>

      <div className="p-6">
        {/* Titre section */}
        <div className="border-b-4 border-pink-600 pb-3 mb-6">
          <h2 className="font-headline text-6xl text-pink-600">PEOPLE</h2>
          <p className="text-sm font-bold uppercase tracking-wide">Exclusivités • Révélations • Confidences</p>
        </div>

        {/* Article principal Britney - Pleine largeur */}
        <div className="border-4 border-black p-6 mb-6 bg-gray-50">
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2">
              <div className="bg-orange-500 text-white text-xs px-3 py-1 inline-block mb-3 font-bold">
                PHOTOS EXCLUSIVES
              </div>
              <h3 className="font-headline text-5xl mb-3 leading-tight">Britney Spears</h3>
              <p className="text-3xl font-bold italic mb-4">Si seule, si instable...</p>
              
              <div className="bg-purple-600 text-white p-4 mb-4">
                <p className="font-bold text-lg">SON CALVAIRE CONTINUE</p>
                <p className="text-sm mt-2">Les dernières vidéos postées sur Instagram inquiètent ses fans. Que se passe-t-il vraiment ?</p>
              </div>
              
            </div>
            
            <div>
              <div className="h-64 bg-gray-200 border-2 border-black mb-3 flex items-center justify-center">
                <img
                  src="/BritneySpears.png"
                  alt="Britney Spears"
                  className="w-full h-full object-cover object-[0%_10%]"
                />
              </div>
              <p className="text-xs text-center font-bold bg-black text-white p-2">
                Les fans s'inquiètent pour la star
              </p>
            </div>
          </div>
        </div>

        {/* Articles secondaires */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Article Zendaya */}
          <div className="border-4 border-black p-4">
            <div className="bg-yellow-400 text-black font-headline text-lg px-3 py-1 inline-block mb-3">
              EXCLUSIF
            </div>
            <h3 className="font-headline text-3xl mb-2">ZENDAYA & TOM HOLLAND</h3>
            <p className="text-xl font-bold mb-3">Leur mariage révélé par le styliste de l'actrice, Law Roach ! INFO OU INTOX ?</p>
            
            <div className="h-40 bg-gray-200 border-2 border-black mb-3 flex items-center justify-center">
              <img src="/zendaya-wedding.jpg" alt="Zendaya & Tom Holland" className="w-full h-full object-cover object-[0%_10%]" />
            </div>
            
            <div className="bg-blue-100 p-3 border-l-4 border-blue-600">
              <p className="text-sm font-bold">"Leur mariage a déjà eu lieu, vous l'avez raté !" a-t-il déclaré.</p>
            </div>
          </div>

          {/* Article JOJO */}
          <div className="border-4 border-black p-4">
            <h3 className="font-headline text-3xl mb-2">JOJO</h3>
            <p className="text-xl font-bold mb-3">La chanteuse derrière le tube "Leave (Get Out)" ou "Too Little Too Late" travaille toujours aussi dur pour nous !</p>
            
            <div className="h-40 bg-gray-200 border-2 border-black mb-3 flex items-center justify-center">
              <img src="/jojo.jpg" alt="Jojo" className="w-full h-full object-cover object-[0%_15%]" />
            </div>
            
            <div className="space-y-2">
              <div className="bg-pink-200 p-2 border-l-4 border-pink-600">
                <p className="text-sm font-bold">• Ses nouvelles chansons</p>
              </div>
              <div className="bg-green-200 p-2 border-l-4 border-green-600">
                <p className="text-sm font-bold">• Ses prochains concerts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Encart "À lire aussi" */}
        <div className="border-2 border-gray-400 p-4 bg-gray-100 mb-6">
          <h4 className="font-headline text-xl mb-3">À LIRE AUSSI DANS CE NUMÉRO</h4>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="font-bold">• L'incroyable destin de...</p>
              <p className="text-xs">Page 20</p>
            </div>
            <div>
              <p className="font-bold">• Leur histoire d'amour secrète</p>
              <p className="text-xs">Page 24</p>
            </div>
            <div>
              <p className="font-bold">• Les confidences de...</p>
              <p className="text-xs">Page 28</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between border-t-4 border-black pt-4">
          <button 
            onClick={() => setCurrentPage('mode')} 
            className="font-bold hover:underline text-lg"
          >
            ← MODE & BEAUTÉ
          </button>
          <button 
            onClick={() => setCurrentPage('astro')} 
            className="font-bold bg-black text-white px-6 py-2 hover:bg-gray-800 transition"
          >
            ASTRO & JEUX →
          </button>
        </div>
      </div>
    </div>
  );
};

export default CelebrityPage;