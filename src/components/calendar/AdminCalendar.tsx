import React, { useState } from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  addMonths,
  subMonths,
  startOfToday,
  isBefore,
  startOfDay,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { DayCell } from './DayCell';
import { CalendarMetrics } from './CalendarMetrics';
import type { Reservation } from '../../types/reservation';

interface AdminCalendarProps {
  reservations: Reservation[];
  onDateSelect: (date: Date) => void;
  selectedDate: Date;
}

export const AdminCalendar: React.FC<AdminCalendarProps> = ({
  reservations,
  onDateSelect,
  selectedDate,
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'cancelled'>('all');
  const today = startOfToday();

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const filteredReservations = reservations.filter(res => {
    if (statusFilter === 'all') return true;
    return res.status === statusFilter;
  });

  const exportData = () => {
    const data = filteredReservations.map(res => ({
      ...res,
      date: format(new Date(res.date), 'dd/MM/yyyy'),
    }));
    
    const csv = [
      ['Data', 'Horário', 'Cliente', 'Telefone', 'Pessoas', 'Duração', 'Status'],
      ...data.map(r => [
        r.date,
        r.time,
        r.customerName,
        r.customerPhone,
        r.people,
        r.duration,
        r.status,
      ]),
    ]
      .map(row => row.join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reservas-${format(currentMonth, 'MM-yyyy')}.csv`;
    a.click();
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <CalendarMetrics date={selectedDate} reservations={filteredReservations} />

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCurrentMonth(prev => subMonths(prev, 1))}
            disabled={isSameMonth(currentMonth, today)}
            className="p-2 hover:bg-gray-100 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-semibold">
            {format(currentMonth, "MMMM 'de' yyyy", { locale: ptBR })}
          </h2>
          <button
            onClick={() => setCurrentMonth(prev => addMonths(prev, 1))}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value as typeof statusFilter)}
            className="rounded-md border-gray-300 text-sm"
          >
            <option value="all">Todas</option>
            <option value="active">Confirmadas</option>
            <option value="cancelled">Canceladas</option>
          </select>

          <button
            onClick={exportData}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <Download className="w-4 h-4" />
            Exportar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
          <div key={day} className="text-center text-sm font-medium text-gray-500">
            {day}
          </div>
        ))}

        {days.map(date => (
          <DayCell
            key={date.toISOString()}
            date={date}
            reservations={filteredReservations}
            isSelected={format(date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')}
            isDisabled={
              !isSameMonth(date, currentMonth) ||
              isBefore(startOfDay(date), startOfDay(today))
            }
            onClick={() => onDateSelect(date)}
          />
        ))}
      </div>
    </div>
  );
};