import React from 'react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { isAvailableDay, isHolidayMonth, isMonday, isNationalHoliday } from '../utils/timeUtils';
import 'react-day-picker/dist/style.css';

interface CalendarProps {
  selectedDate: Date;
  onSelect: (date: Date) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ selectedDate, onSelect }) => {
  const today = new Date();

  const disabledDays = (date: Date) => {
    return (isMonday(date) && !isHolidayMonth(date)) || isNationalHoliday(date);
  };

  return (
    <div className="bg-white p-4 rounded-lg">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Data Selecionada: {format(selectedDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
        </h3>
      </div>
      <DayPicker
        mode="single"
        selected={selectedDate}
        onSelect={(date) => date && isAvailableDay(date) && onSelect(date)}
        locale={ptBR}
        fromDate={today}
        disabled={disabledDays}
        modifiers={{
          today: today,
          holiday: (date) => isMonday(date) && isHolidayMonth(date),
          nationalHoliday: isNationalHoliday,
        }}
        modifiersStyles={{
          today: {
            fontWeight: 'bold',
            color: '#2563eb',
          },
          holiday: {
            backgroundColor: '#dbeafe',
            color: '#1e40af',
          },
          nationalHoliday: {
            backgroundColor: '#fee2e2',
            color: '#991b1b',
            textDecoration: 'line-through',
          },
        }}
        styles={{
          caption: { color: '#1e40af' },
          head: { color: '#6b7280' },
          day: {
            margin: '2px',
            borderRadius: '8px',
          },
          selected: {
            backgroundColor: '#2563eb',
            color: 'white',
          },
        }}
        footer={
          <div className="mt-4 space-y-2 text-sm text-gray-600">
            
          </div>
        }
      />
    </div>
  );
};