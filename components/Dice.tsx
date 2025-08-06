
import React from 'react';

interface DiceProps {
  value: number;
  isRolling: boolean;
}

const Dot: React.FC<{ position: string }> = ({ position }) => (
  <div className={`w-4 h-4 md:w-6 md:h-6 bg-gray-800 rounded-full ${position}`}></div>
);

const Dice: React.FC<DiceProps> = ({ value, isRolling }) => {
  const dieFaceClasses = "w-24 h-24 md:w-32 md:h-32 bg-white rounded-2xl shadow-lg flex items-center justify-center p-4 transition-transform duration-500";
  const rollingClasses = isRolling ? 'animate-spin' : '';

  const renderDots = (val: number) => {
    const patterns: { [key: number]: React.ReactNode } = {
      1: <div className="flex justify-center items-center w-full h-full"><Dot position="" /></div>,
      2: <div className="flex justify-between items-center w-full h-full"><Dot position="self-start" /><Dot position="self-end" /></div>,
      3: <div className="flex justify-between items-center w-full h-full"><Dot position="self-start" /><Dot position="" /><Dot position="self-end" /></div>,
      4: <div className="grid grid-cols-2 grid-rows-2 gap-4 w-full h-full"><Dot position="" /><Dot position="" /><Dot position="" /><Dot position="" /></div>,
      5: <div className="relative w-full h-full flex items-center justify-center">
           <div className="absolute top-1 left-1"><Dot position="" /></div>
           <div className="absolute top-1 right-1"><Dot position="" /></div>
           <Dot position="" />
           <div className="absolute bottom-1 left-1"><Dot position="" /></div>
           <div className="absolute bottom-1 right-1"><Dot position="" /></div>
         </div>,
      6: <div className="grid grid-cols-2 grid-rows-3 gap-2 w-full h-full place-items-center"><Dot position="" /><Dot position="" /><Dot position="" /><Dot position="" /><Dot position="" /><Dot position="" /></div>,
    };
    return patterns[val] || null;
  };

  return (
    <div className={`${dieFaceClasses} ${rollingClasses}`}>
      {!isRolling && renderDots(value)}
    </div>
  );
};

export default Dice;
