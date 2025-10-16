import React from 'react';
import { Clock } from 'lucide-react';
import type { TimeSlot } from '../types/reservation';

interface SecondTimeSlotSelectorProps {
  availableTimeSlots: TimeSlot[];
  onSelect: (time: string) => void;
  onCancel: () => void;
  selectedTime?: string;
  firstSelectedTime: string;
}

export const SecondTimeSlotSelector: React.FC<SecondTimeSlotSelectorProps> = ({
  availableTimeSlots,
  onSelect,
  onCancel,
  selectedTime,
  firstSelectedTime,
}) => {
  // Filter out the first selected time slot
  const filteredTimeSlots = availableTimeSlots.filter(
    slot => slot.time !== firstSelectedTime
  );

  return (
    <div className="mt-4 p-3 md:p-4 bg-yellow-50 dark:bg-yellow-900/50 rounded-lg border border-yellow-200 dark:border-yellow-700">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
        <h3 className="text-base md:text-lg font-semibold text-yellow-800 dark:text-yellow-200">
          Selecione o segundo horário de 30 minutos
        </h3>
      </div>
      
      <div className="grid grid-cols-2 gap-2 mb-4">
        {filteredTimeSlots.map((slot) => (
          <button
            key={slot.time}
            onClick={() => onSelect(slot.time)}
            disabled={slot.isBooked}
            className={`
              p-2 md:p-3 rounded-lg border text-xs md:text-sm transition-colors
              ${
                selectedTime === slot.time
                  ? 'bg-yellow-500 dark:bg-yellow-600 text-white border-yellow-600 dark:border-yellow-700'
                  : slot.isBooked
                  ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-yellow-500 dark:hover:border-yellow-600'
              }
            `}
          >
            {slot.time}
          </button>
        ))}
      </div>

      <button
        onClick={onCancel}
        className="w-full py-2 px-4 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm md:text-base"
      >
        Voltar para seleção de duração
      </button>
    </div>
  );
};