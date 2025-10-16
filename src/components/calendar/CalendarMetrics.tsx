import React from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { BarChart3, TrendingUp, Users } from 'lucide-react';
import type { Reservation } from '../../types/reservation';

interface CalendarMetricsProps {
  date: Date;
  reservations: Reservation[];
}

export const CalendarMetrics: React.FC<CalendarMetricsProps> = ({ date, reservations }) => {
  const totalReservations = reservations.length;
  const confirmedReservations = reservations.filter(r => r.status === 'active').length;
  const cancelledReservations = reservations.filter(r => r.status === 'cancelled').length;
  const occupancyRate = (confirmedReservations / 20) * 100; // Assuming 20 slots per day

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Total de Reservas</p>
            <p className="text-2xl font-semibold text-gray-900">{totalReservations}</p>
          </div>
          <Users className="w-8 h-8 text-blue-500" />
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Taxa de Ocupação</p>
            <p className="text-2xl font-semibold text-gray-900">{occupancyRate.toFixed(1)}%</p>
          </div>
          <BarChart3 className="w-8 h-8 text-green-500" />
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Confirmadas vs Canceladas</p>
            <p className="text-2xl font-semibold text-gray-900">
              {confirmedReservations}/{cancelledReservations}
            </p>
          </div>
          <TrendingUp className="w-8 h-8 text-purple-500" />
        </div>
      </div>
    </div>
  );
};