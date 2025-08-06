
import React from 'react';
import { Roll } from '../types';

interface RollHistoryProps {
  history: Roll[];
}

const RollHistory: React.FC<RollHistoryProps> = ({ history }) => {
  return (
    <div className="w-full max-w-sm bg-white/50 backdrop-blur-sm rounded-xl shadow-lg p-4 mt-8">
      <h3 className="text-xl font-bold text-gray-800 mb-3 text-center border-b-2 border-gray-300 pb-2">Roll History</h3>
      {history.length === 0 ? (
        <p className="text-center text-gray-600 italic">No rolls yet. Start playing!</p>
      ) : (
        <ul className="space-y-2 max-h-60 overflow-y-auto pr-2">
          {history.map((roll, index) => (
            <li
              key={index}
              className={`flex justify-between items-center p-2 rounded-md transition-colors duration-300 ${
                roll.isDouble ? 'bg-yellow-200' : 'bg-gray-100'
              }`}
            >
              <span className="font-semibold text-gray-500">Roll #{history.length - index}</span>
              <span className="text-gray-700">[{roll.dice1}, {roll.dice2}]</span>
              <span
                className={`font-bold text-lg ${
                  roll.isDouble ? 'text-red-600 animate-pulse' : 'text-gray-800'
                }`}
              >
                {roll.isDouble && 'D! '}
                {roll.total}
              </span>
            </li>
          )).reverse() /* Show newest first */}
        </ul>
      )}
    </div>
  );
};

export default RollHistory;
