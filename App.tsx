
import React, { useState, useCallback, useEffect } from 'react';
import Dice from './components/Dice';
import RollHistory from './components/RollHistory';
import { fetchMonopolyFact } from './services/geminiService';
import { Roll } from './types';

const App: React.FC = () => {
  const [dice, setDice] = useState<[number, number]>([1, 1]);
  const [history, setHistory] = useState<Roll[]>([]);
  const [isRolling, setIsRolling] = useState(false);
  const [doublesCount, setDoublesCount] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [funFact, setFunFact] = useState('');
  const [isFetchingFact, setIsFetchingFact] = useState(false);
  
  const handleRoll = useCallback(() => {
    if (isRolling) return;

    setIsRolling(true);
    setMessage(null);

    setTimeout(() => {
      const die1 = Math.floor(Math.random() * 6) + 1;
      const die2 = Math.floor(Math.random() * 6) + 1;
      const total = die1 + die2;
      const isDouble = die1 === die2;
      
      let currentDoublesCount = isDouble ? doublesCount + 1 : 0;

      if (currentDoublesCount > 0) {
        if (currentDoublesCount === 3) {
          setMessage('3rd Double! Go to Jail!');
          currentDoublesCount = 0; // Reset after going to jail
        } else {
          setMessage('Doubles! Roll again!');
        }
      }

      setDoublesCount(currentDoublesCount);
      setDice([die1, die2]);
      const newRoll: Roll = { dice1: die1, dice2: die2, total: total, isDouble: isDouble };
      setHistory(prevHistory => [...prevHistory, newRoll]);
      setIsRolling(false);
    }, 1000); // 1s for roll animation
  }, [isRolling, doublesCount]);
  
  const handleFetchFact = useCallback(async () => {
      setIsFetchingFact(true);
      const fact = await fetchMonopolyFact();
      setFunFact(fact);
      setIsFetchingFact(false);
  }, []);

  // Fetch an initial fun fact on component mount
  useEffect(() => {
    handleFetchFact();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const total = dice[0] + dice[1];

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 font-sans text-gray-800">
      <header className="text-center mb-8">
        <h1 className="text-5xl md:text-7xl font-bold text-white" style={{ textShadow: '2px 2px 4px #00000080' }}>
          Monopoly Dice
        </h1>
        <p className="text-xl text-white/90" style={{ textShadow: '1px 1px 2px #00000080' }}>
          Roll the dice to move your token!
        </p>
      </header>
      
      <main className="flex flex-col items-center">
        <div className="flex gap-4 md:gap-8 mb-4">
          <Dice value={dice[0]} isRolling={isRolling} />
          <Dice value={dice[1]} isRolling={isRolling} />
        </div>

        {!isRolling && (
          <div className="text-center mb-4 h-16 flex flex-col justify-center items-center">
              <p className="text-4xl font-bold text-white" style={{ textShadow: '2px 2px 4px #00000080' }}>
                Total: {total}
              </p>
            {message && (
              <p className="text-2xl font-semibold text-red-700 bg-white/70 px-4 py-1 rounded-full mt-2 animate-bounce">
                {message}
              </p>
            )}
          </div>
        )}
        {isRolling && <div className="h-16 mb-4"></div> /* Placeholder for spacing */}

        <button
          onClick={handleRoll}
          disabled={isRolling}
          className="px-12 py-4 bg-red-600 text-white font-bold text-2xl rounded-lg shadow-xl hover:bg-red-700 active:bg-red-800 transition-all duration-200 transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
        >
          {isRolling ? 'Rolling...' : 'Roll Dice'}
        </button>

        <div className="mt-8 p-4 bg-white/50 backdrop-blur-sm rounded-xl shadow-lg w-full max-w-sm text-center">
          <h4 className="font-bold text-lg text-gray-800">Monopoly Fun Fact</h4>
          <p className="text-gray-700 italic min-h-[40px] flex items-center justify-center">
             {isFetchingFact ? 'Getting a new fact...' : `"${funFact}"`}
          </p>
           <button onClick={handleFetchFact} disabled={isFetchingFact} className="text-sm mt-2 text-blue-600 hover:underline disabled:text-gray-500">
            {isFetchingFact ? 'Loading...' : 'Get another fact'}
          </button>
        </div>

        <RollHistory history={history} />
      </main>
    </div>
  );
};

export default App;
