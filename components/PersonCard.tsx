import React from 'react';
import { Person } from '../types';
import { useLongPress } from '../hooks/useLongPress';

interface PersonCardProps {
  person: Person;
  onIncrement: (id: string, amount: number) => void;
  onDecrement: (id: string, amount: number) => void;
  onDelete: (id: string) => void;
}

export const PersonCard: React.FC<PersonCardProps> = ({ 
  person, 
  onIncrement, 
  onDecrement, 
  onDelete 
}) => {
  // Long press handlers
  const incrementProps = useLongPress({
    onClick: () => onIncrement(person.id, 1),
    onLongPress: () => onIncrement(person.id, 10),
    ms: 500
  });

  const decrementProps = useLongPress({
    onClick: () => onDecrement(person.id, -1),
    onLongPress: () => onDecrement(person.id, -10),
    ms: 500
  });

  // Visual logic
  const isPositive = person.count > 0;
  const isNegative = person.count < 0;
  const isZero = person.count === 0;

  // Generate visual icons based on count magnitude (max 5 icons)
  const iconCount = Math.min(5, Math.ceil(Math.abs(person.count) / 10)) || 1;
  const visualIcon = isPositive ? '❤️' : isNegative ? '💧' : '✨';
  const icons = isZero ? '시작해보세요!' : Array(iconCount).fill(visualIcon).join('');

  return (
    // Fixed: Removed backdrop-blur-sm which caused sub-pixel rendering shifts on hover
    // Fixed: Added transform-gpu to force layer promotion and prevent layout thrashing
    <div className="bg-white/90 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white flex flex-col items-center justify-between gap-4 relative group transform-gpu">
      
      {/* Background Decor */}
      <div className="absolute -right-4 -top-4 text-[120px] opacity-5 pointer-events-none select-none font-serif">
        {visualIcon}
      </div>

      <button 
        onClick={() => onDelete(person.id)}
        className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-slate-300 hover:text-red-400 p-2 rounded-full hover:bg-red-50 z-20"
        aria-label="Delete"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 6 6 18"/><path d="m6 6 18 12"/>
        </svg>
      </button>

      <div className="text-center w-full mt-2 relative z-10">
        <h3 className="text-xl font-bold text-slate-800 truncate px-2 tracking-tight">{person.name}</h3>
        <div className="h-6 mt-1 text-sm font-medium text-slate-400 flex items-center justify-center gap-1">
          {icons}
        </div>
      </div>

      {/* Fixed: tabular-nums ensures digits have constant width */}
      <div className={`text-6xl font-black font-mono tabular-nums tracking-tighter my-4 relative z-10 transition-colors duration-300 ${
        isPositive ? 'text-pink-500' : isNegative ? 'text-blue-400' : 'text-slate-300'
      }`}>
        {person.count}
      </div>

      <div className="flex items-center gap-4 w-full relative z-10">
        <button
          {...decrementProps}
          className="flex-1 h-16 rounded-2xl border-2 border-slate-100 bg-white text-3xl text-slate-400 hover:text-blue-500 hover:border-blue-200 hover:bg-blue-50 active:scale-95 transition-transform shadow-sm flex items-center justify-center no-select"
        >
          -
        </button>
        {/* Fixed: Added border-2 border-transparent to exactly match the sibling button's box model */}
        <button
          {...incrementProps}
          className="flex-1 h-16 rounded-2xl border-2 border-transparent bg-gradient-to-br from-pink-500 to-rose-500 text-3xl text-white hover:shadow-lg hover:shadow-pink-500/30 active:scale-95 transition-transform shadow-md flex items-center justify-center no-select"
        >
          +
        </button>
      </div>
      
      <div className="text-[10px] text-slate-300 font-medium absolute bottom-2">
        꾹 누르면 10단위 이동
      </div>
    </div>
  );
};