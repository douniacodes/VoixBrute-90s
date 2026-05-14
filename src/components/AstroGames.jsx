import React, { useState, useEffect } from 'react';

const AstroGames = ({ setCurrentPage }) => {
  const [sudokuBoard, setSudokuBoard] = useState([]);
  const [selectedCell, setSelectedCell] = useState(null);
  const [memoryCards, setMemoryCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [memoryMoves, setMemoryMoves] = useState(0);

  const horoscopes = {
    belier: "Semaine intense côté cœur. Une rencontre pourrait tout changer.",
    taureau: "Profitez de cette énergie nouvelle pour vous lancer.",
    gemeaux: "Les astres vous sont favorables. Osez !",
    cancer: "Une surprise vous attend en fin de semaine.",
    lion: "Votre charisme fera des miracles.",
    vierge: "Prenez le temps de vous recentrer.",
    balance: "Belles opportunités professionnelles.",
    scorpion: "Une amitié va se renforcer.",
    sagittaire: "L'amour est dans l'air, ouvrez les yeux.",
    capricorne: "Les projets aboutissent enfin.",
    verseau: "Votre créativité est à son maximum.",
    poissons: "Écoutez votre intuition."
  };

  const generateMemoryCards = () => {
    const icons = ['⭐', '💖', '🎵', '📺', '👗', '💄', '📱', '🎬'];
    const cards = [...icons, ...icons].map((icon, index) => ({
      id: index,
      icon,
      flipped: false,
      matched: false
    }));
    return cards.sort(() => Math.random() - 0.5);
  };

  const generateSamplePuzzle = () => {
    const puzzles = [
      [
        [5,3,'', '',7,'', '', '', ''],
        [6,'', '', 1,9,5, '', '', ''],
        ['',9,8, '', '', '', '',6, ''],
        [8,'', '', '',6,'', '', '',3],
        [4,'', '',8,'',3, '', '',1],
        [7,'', '', '',2,'', '', '',6],
        ['',6, '', '', '', '', 2,8, ''],
        ['', '', '',4,1,9, '', '',5],
        ['', '', '', '',8,'', '',7,9]
      ],
      [
        ['',2,'', 6,'',8, '', '',3],
        [5,'', '',1,'',7, '', '',9],
        ['', '', '', '', '', '', '',4, ''],
        ['', '', '',9,5,3, '', '', ''],
        [7,1,'', '', '', '', '',6,2],
        ['', '', '',2,4,6, '', '', ''],
        ['', '',9, '', '', '', '', '', ''],
        [2,'', '',5,'',1, '', '',6],
        [6,'', '',4,'',9, '',5, '']
      ]
    ];
    return puzzles[Math.floor(Math.random() * puzzles.length)];
  };

  useEffect(() => {
    setSudokuBoard(generateSamplePuzzle());
    setMemoryCards(generateMemoryCards());
  }, []);

  const handleMemoryCardClick = (id) => {
    if (flippedCards.length === 2 || flippedCards.includes(id) || matchedCards.includes(id)) return;
    
    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);
    
    if (newFlipped.length === 2) {
      setMemoryMoves(memoryMoves + 1);
      const [first, second] = newFlipped;
      const firstCard = memoryCards.find(c => c.id === first);
      const secondCard = memoryCards.find(c => c.id === second);
      
      if (firstCard.icon === secondCard.icon) {
        setMatchedCards([...matchedCards, first, second]);
        setFlippedCards([]);
        if (matchedCards.length + 2 === memoryCards.length) {
          setTimeout(() => alert(`🎉 Bravo ! Terminé en ${memoryMoves + 1} coups !`), 300);
        }
      } else {
        setTimeout(() => setFlippedCards([]), 800);
      }
    }
  };

  const resetMemory = () => {
    setMemoryCards(generateMemoryCards());
    setFlippedCards([]);
    setMatchedCards([]);
    setMemoryMoves(0);
  };

  const handleCellChange = (row, col, value) => {
    if (value === '' || /^[1-9]$/.test(value)) {
      const newBoard = [...sudokuBoard];
      newBoard[row][col] = value;
      setSudokuBoard(newBoard);
    }
  };

  const solveSudoku = () => {
    const board = JSON.parse(JSON.stringify(sudokuBoard));
    
    const isValid = (board, row, col, num) => {
      for (let x = 0; x < 9; x++) {
        if (board[row][x] === num) return false;
      }
      for (let x = 0; x < 9; x++) {
        if (board[x][col] === num) return false;
      }
      const startRow = Math.floor(row / 3) * 3;
      const startCol = Math.floor(col / 3) * 3;
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          if (board[i + startRow][j + startCol] === num) return false;
        }
      }
      return true;
    };

    const solve = (board) => {
      for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
          if (board[row][col] === '') {
            for (let num = 1; num <= 9; num++) {
              if (isValid(board, row, col, num.toString())) {
                board[row][col] = num.toString();
                if (solve(board)) return true;
                board[row][col] = '';
              }
            }
            return false;
          }
        }
      }
      return true;
    };

    if (solve(board)) {
      setSudokuBoard(board);
    } else {
      alert("Cette grille n'a pas de solution !");
    }
  };

  const resetSudoku = () => {
    setSudokuBoard(generateSamplePuzzle());
    setSelectedCell(null);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-2xl">
      <div className="bg-black text-white py-2 px-4 text-xs font-bold">
        VOIX BRUTE • ASTRO • JEUX • HOROSCOPE
      </div>

      <div className="p-6">
        <h2 className="font-headline text-5xl mb-6 border-b-2 border-black pb-2">ASTRO & JEUX</h2>
        
        <div className="grid grid-cols-2 gap-8">
          <div>
            <h3 className="font-headline text-3xl text-red-500 mb-4">HOROSCOPE</h3>
            <p className="text-sm mb-4">Semaine du 10 au 16 mai</p>
            
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {Object.entries(horoscopes).map(([sign, text]) => (
                <div key={sign} className="border-b border-gray-300 pb-2">
                  <span className="font-headline text-xl uppercase">{sign}</span>
                  <p className="text-sm">{text}</p>
                </div>
              ))}
            </div>
            
            <div className="bg-black text-white p-3 mt-4 text-center">
              <p className="font-bold">VOTRE NUMÉRO CHANCE: 23</p>
            </div>
          </div>

          <div>
            <h3 className="font-headline text-3xl text-indigo-700 mb-4">JEUX</h3>
            
            <div className="border-4 border-black p-4 mb-6">
              <h4 className="font-headline text-xl mb-3">MEMORY 90s</h4>
              <p className="text-xs mb-3">Retrouvez les paires ! Coups: {memoryMoves}</p>
              <div className="grid grid-cols-4 gap-2 mb-3">
                {memoryCards.map((card) => (
                  <button
                    key={card.id}
                    onClick={() => handleMemoryCardClick(card.id)}
                    className={`h-16 w-16 border-2 border-black text-3xl font-bold transition-all ${
                      flippedCards.includes(card.id) || matchedCards.includes(card.id)
                        ? 'bg-pink-200'
                        : 'bg-gray-800 hover:bg-gray-700'
                    }`}
                  >
                    {flippedCards.includes(card.id) || matchedCards.includes(card.id) ? card.icon : '?'}
                  </button>
                ))}
              </div>
              <button onClick={resetMemory} className="bg-purple-600 text-white px-3 py-1 text-sm rounded">
                Nouvelle partie
              </button>
            </div>

            <div className="border-4 border-black p-4 mb-6">
              <h4 className="font-headline text-xl mb-3">SUDOKU</h4>
              <div className="grid grid-cols-9 gap-0 border-2 border-black">
                {sudokuBoard.map((row, rowIndex) => 
                  row.map((cell, colIndex) => (
                    <input
                      key={`${rowIndex}-${colIndex}`}
                      type="text"
                      maxLength="1"
                      value={cell}
                      onChange={(e) => handleCellChange(rowIndex, colIndex, e.target.value)}
                      onClick={() => setSelectedCell({ row: rowIndex, col: colIndex })}
                      className={`w-8 h-8 text-center border border-gray-300 ${(rowIndex + 1) % 3 === 0 && rowIndex !== 8 ? 'border-b-2 border-b-black' : ''} ${(colIndex + 1) % 3 === 0 && colIndex !== 8 ? 'border-r-2 border-r-black' : ''} ${selectedCell?.row === rowIndex && selectedCell?.col === colIndex ? 'bg-yellow-100' : ''} focus:outline-none focus:bg-blue-50`}
                    />
                  ))
                )}
              </div>
              <div className="flex gap-2 mt-4">
                <button onClick={solveSudoku} className="bg-indigo-600 text-white px-3 py-1 text-sm rounded">
                  Résoudre
                </button>
                <button onClick={resetSudoku} className="bg-gray-500 text-white px-3 py-1 text-sm rounded">
                  Nouvelle grille
                </button>
              </div>
            </div>

            <div className="bg-yellow-100 border-4 border-black p-4">
              <h4 className="font-headline text-xl mb-2">TEST : ÊTES-VOUS UNE VRAIE FAN DES 90s ?</h4>
              <div className="space-y-2 text-sm">
                <p>1. Quelle était votre émission préférée ?</p>
                <p>2. Le premier CD que vous avez acheté ?</p>
                <p>3. Votre look 90s préféré ?</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-4 border-red-600 p-4 bg-red-500 text-white text-center">
          <p className="font-headline text-2xl mb-2">💡 LE SAVIEZ-VOUS ?</p>
          <p className="font-bold text-sm">En 1996, il fallait 38 heures pour télécharger un film de 700 MB avec un modem 56k !</p>
          <p className="text-xs mt-2 italic">Et on payait la connexion à la minute... 💸</p>
        </div>

        <div className="flex justify-between mt-8 border-t-2 border-black pt-4">
          <button onClick={() => setCurrentPage('celebrity')} className="font-bold hover:underline">← PEOPLE</button>
          <button onClick={() => setCurrentPage('cover')} className="font-bold bg-yellow-500 text-black px-4 py-2 hover:bg-yellow-400">RETOUR COUVERTURE</button>
        </div>
      </div>
    </div>
  );
};

export default AstroGames;
