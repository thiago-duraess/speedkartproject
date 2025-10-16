import React from 'react';
import { format, isSameMonth, isToday, isBefore, startOfDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { Reservation } from '../../types/reservation';

interface DayCellProps {
  date: Date;
  reservations: Reservation[];
  isSelected: boolean;
  isDisabled: boolean;
  onClick: () => void;
}

export const DayCell: React.FC<DayCellProps> = ({
  date,
  reservations,
  isSelected,
  isDisabled,
  onClick,
}) => {
  const dayReservations = reservations.filter(r => r.date === format(date, 'yyyy-MM-dd'));
  const occupancyRate = (dayReservations.length / 20) * 100; // Assuming 20 slots per day
  const isPastDay = isBefore(startOfDay(date), startOfDay(new Date()));
  
  const getOccupancyColor = (rate: number) => {
    if (rate >= 80) return 'bg-orange-300';
    if (rate >= 50) return 'bg-yellow-100';
    return 'bg-green-100';
  };

  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`
        w-full aspect-square p-2 relative rounded-lg transition-all
        ${isSelected ? 'ring-2 ring-blue-500' : ''}
        ${isDisabled ? 'opacity-50 cursor-not-allowed bg-gray-100' : 'hover:bg-gray-50'}
        ${isToday(date) ? 'font-bold' : ''}
        ${isPastDay ? 'text-gray-400' : ''}
      `}
    >
      <span className="text-sm">{format(date, 'd')}</span>
      {dayReservations.length > 0 && !isPastDay && (
        <div
          className={`absolute bottom-1 left-1 right-1 h-1 rounded-full ${getOccupancyColor(
            occupancyRate
          )}`}
        />
      )}
    </button>
  );
};