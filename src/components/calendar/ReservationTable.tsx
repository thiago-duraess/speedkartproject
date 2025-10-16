import React from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Clock, User, Phone, Users } from 'lucide-react';
import type { Reservation } from '../../types/reservation';

interface ReservationTableProps {
  date: Date;
  reservations: Reservation[];
}

export const ReservationTable: React.FC<ReservationTableProps> = ({ date, reservations }) => {
  const dayReservations = reservations.filter(
    res => res.date === format(date, 'yyyy-MM-dd')
  );

  if (dayReservations.length === 0) {
    return (
      <div className="mt-8 text-center p-8 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-gray-500">Nenhuma reserva encontrada para {format(date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</p>
      </div>
    );
  }

  return (
    <div className="mt-8 overflow-hidden rounded-lg border border-gray-200">
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          Reservas para {format(date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Horário
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cliente
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Telefone
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Pessoas
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Duração
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {dayReservations
              .sort((a, b) => a.time.localeCompare(b.time))
              .map((reservation) => (
                <tr key={reservation.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Clock className="flex-shrink-0 h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{reservation.time}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <User className="flex-shrink-0 h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{reservation.customerName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Phone className="flex-shrink-0 h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{reservation.customerPhone}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Users className="flex-shrink-0 h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{reservation.people}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">{reservation.duration}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      reservation.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {reservation.status === 'active' ? 'Confirmada' : 'Cancelada'}
                    </span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};