import React, { useMemo } from 'react';
import { Modal } from './ui/Modal';
import { Calendar, Clock, User, Phone, Users, CreditCard } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { TRACK_PRICES } from '../constants/prices';

interface ReservationConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  data: {
    name: string;
    phone: string;
    people: number;
    duration: string;
    date: Date;
    time: string;
    secondTimeSlot?: string | null;
  };
}

export const ReservationConfirmationModal: React.FC<ReservationConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  data,
}) => {
  const priceInfo = useMemo(() => {
    if (!data.duration) return { basePrice: 0, totalPrice: 0, pricePerPerson: '' };
    const price = TRACK_PRICES.find(p => p.duration === data.duration);
    if (!price) return { basePrice: 0, totalPrice: 0, pricePerPerson: '' };
    
    // Parse price string (e.g., "R$58,00" -> 5800)
    const basePrice = parseInt(price.price.replace(/\D/g, ''));
    // Convert to actual price (58.00)
    const pricePerPerson = basePrice / 100;
    // Calculate total
    const totalPrice = pricePerPerson * data.people;
    
    return {
      pricePerPerson: price.price,
      totalPrice
    };
  }, [data.duration, data.people]);

  const formattedTotalPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(priceInfo.totalPrice);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Confirmar Reserva"
      size="md"
    >
      <div className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
            <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
              {format(data.date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
            </p>
          </div>

          <div className="flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
            <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="text-sm font-medium text-emerald-900 dark:text-emerald-100">
                Horário: {data.time}
              </p>
              {data.secondTimeSlot && (
                <p className="text-sm text-emerald-700 dark:text-emerald-300 mt-1">
                  Segundo horário: {data.secondTimeSlot}
                </p>
              )}
              <p className="text-sm text-emerald-700 dark:text-emerald-300 mt-1">
                Duração: {data.duration}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <User className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {data.name}
              </p>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <Phone className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {data.phone}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <Users className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {data.people} {data.people === 1 ? 'pessoa' : 'pessoas'}
            </p>
          </div>

          <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-800">
            <CreditCard className="w-5 h-5 text-green-600 dark:text-green-400" />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-green-900 dark:text-green-100">
                  Valor por pessoa:
                </p>
                <p className="text-sm font-semibold text-green-900 dark:text-green-100">
                  {priceInfo.pricePerPerson}
                </p>
              </div>
              <div className="flex items-center justify-between mt-1">
                <p className="text-sm font-medium text-green-900 dark:text-green-100">
                  Número de pessoas:
                </p>
                <p className="text-sm font-semibold text-green-900 dark:text-green-100">
                  {data.people}
                </p>
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-green-200 dark:border-green-700">
                <p className="text-base font-bold text-green-900 dark:text-green-100">
                  Valor Total:
                </p>
                <p className="text-lg font-bold text-green-900 dark:text-green-100">
                  {formattedTotalPrice}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg border border-yellow-200 dark:border-yellow-800">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            Todas as reservas <span className="font-bold text-red-600 dark:text-red-400">obrigatoriamente</span> deverão chegar com <span className="font-bold text-red-600 dark:text-red-400">20 MINUTOS</span> de antecedência para o início de todos os processos preparativos!
          </p>
        </div>

        <div className="flex gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onConfirm}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Confirmar Dados
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            Revisar Dados
          </button>
        </div>
      </div>
    </Modal>
  );
};