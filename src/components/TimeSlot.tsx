import React from 'react';
import { Clock, Flag } from 'lucide-react';

interface TimeSlotProps {
  time: string;
  isBooked: boolean;
  onSelect: (time: string) => void;
}

export const TimeSlotComponent: React.FC<TimeSlotProps> = ({
  time,
  isBooked,
  onSelect,
}) => {
  return (
    <button
      onClick={() => !isBooked && onSelect(time)}
      disabled={isBooked}
      className={`
        flex items-center gap-2 p-3 md:p-4 rounded-lg transition-all text-sm md:text-base relative overflow-hidden
        ${
          isBooked
            ? 'bg-red-100 text-red-800 cursor-not-allowed'
            : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 hover:transform hover:scale-105 cursor-pointer'
        }
      `}
      title={isBooked ? 'Horário Reservado' : 'Horário Disponível'}
    >
      {isBooked ? (
        <Clock className="w-4 h-4 md:w-5 md:h-5" />
      ) : (
        <Flag className="w-4 h-4 md:w-5 md:h-5 racing-pulse text-emerald-600" />
      )}
      <span className="font-medium relative z-10">{time}</span>
      <span className="text-xs md:text-sm ml-auto relative z-10">
        {isBooked ? '(Ocupado)' : '(Livre)'}
      </span>
      {!isBooked && (
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-50 to-emerald-100 opacity-50" 
             style={{ clipPath: 'polygon(0 0, 100% 0, 90% 100%, 0% 100%)' }} />
      )}
    </button>
  );
};