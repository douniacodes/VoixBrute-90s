import React, { useState } from 'react';
import CoverPage from './components/CoverPage';
import ModeBeaute from './components/ModeBeaute';
import CelebrityPage from './components/CelebrityPage';
import AstroGames from './components/AstroGames';
import Navigation from './components/Navigation';

function App() {
  const [currentPage, setCurrentPage] = useState('cover');

  const pages = {
    cover: <CoverPage setCurrentPage={setCurrentPage} />,
    mode: <ModeBeaute setCurrentPage={setCurrentPage} />,
    celebrity: <CelebrityPage setCurrentPage={setCurrentPage} />,
    astro: <AstroGames setCurrentPage={setCurrentPage} />
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-700 to-black">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="container mx-auto p-4">
        {pages[currentPage]}
      </main>
    </div>
  );
}

export default App;