import React, { useMemo, useState } from 'react';
import { format, parseISO, isFuture } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Calendar, Clock, User, Phone, Users, CheckCircle, XCircle, Edit2, AlertTriangle, DollarSign, Eye, EyeOff } from 'lucide-react';
import { EditReservationModal } from './EditReservationModal';
import { Modal } from '../ui/Modal';
import { useReservations } from '../../contexts/ReservationContext';
import { calculateReservationValue, formatCurrency } from '../../utils/priceUtils';
import type { Reservation } from '../../types/reservation';
import { motion, AnimatePresence } from 'framer-motion';

interface ReservationsListProps {
  reservations: Reservation[];
}

interface GroupedReservations {
  [key: string]: Reservation[];
}

export const ReservationsList: React.FC<ReservationsListProps> = ({ reservations }) => {
  const { cancelReservation, updateReservation } = useReservations();
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showValues, setShowValues] = useState(true);

  const groupedReservations = useMemo(() => {
    return reservations.reduce((acc: GroupedReservations, reservation) => {
      if (!acc[reservation.date]) {
        acc[reservation.date] = [];
      }
      acc[reservation.date].push(reservation);
      return acc;
    }, {});
  }, [reservations]);

  const sortedDates = useMemo(() => {
    return Object.keys(groupedReservations).sort((a, b) => {
      return new Date(b).getTime() - new Date(a).getTime();
    });
  }, [groupedReservations]);

  const calculateDayTotal = (dayReservations: Reservation[]): number => {
    return dayReservations.reduce((total, reservation) => {
      if (reservation.status === 'active') {
        return total + calculateReservationValue(reservation);
      }
      return total;
    }, 0);
  };

  const handleEdit = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setShowEditModal(true);
  };

  const handleCancelReservation = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setShowCancelModal(true);
  };

  const handleSaveEdit = (updatedReservation: Reservation) => {
    updateReservation(updatedReservation.id, updatedReservation);
  };

  const confirmCancelReservation = () => {
    if (selectedReservation) {
      cancelReservation(selectedReservation.id);
      setShowCancelModal(false);
      setSelectedReservation(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-end">
        <button
          onClick={() => setShowValues(!showValues)}
          className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-lg shadow hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          {showValues ? (
            <>
              <EyeOff className="w-5 h-5" />
              <span>Ocultar Valores</span>
            </>
          ) : (
            <>
              <Eye className="w-5 h-5" />
              <span>Mostrar Valores</span>
            </>
          )}
        </button>
      </div>

      {sortedDates.map(date => {
        const dayReservations = groupedReservations[date];
        const dayTotal = calculateDayTotal(dayReservations);

        return (
          <div key={date} className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
            <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
                    {format(parseISO(date), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                  </h3>
                </div>
                <AnimatePresence mode="wait">
                  {showValues && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="flex items-center gap-2 bg-green-50 dark:bg-green-900/30 px-4 py-2 rounded-lg"
                    >
                      <DollarSign className="h-5 w-5 text-green-600 dark:text-green-400" />
                      <span className="text-sm font-medium text-green-800 dark:text-green-200">
                        Total do dia: {formatCurrency(dayTotal)}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
            
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {dayReservations.map(reservation => {
                const reservationValue = calculateReservationValue(reservation);
                
                return (
                  <div key={reservation.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-gray-400" />
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {reservation.time} - {reservation.duration}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <User className="h-5 w-5 text-gray-400" />
                        <span className="text-sm text-gray-900 dark:text-white">
                          {reservation.customerName}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Phone className="h-5 w-5 text-gray-400" />
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {reservation.customerPhone}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <Users className="h-5 w-5 text-gray-400" />
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {reservation.people} {reservation.people === 1 ? 'pessoa' : 'pessoas'}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {reservation.status === 'active' ? (
                            <>
                              <button
                                onClick={() => handleEdit(reservation)}
                                className="p-1 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                                title="Editar reserva"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleCancelReservation(reservation)}
                                className="p-1 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                                title="Cancelar reserva"
                              >
                                <XCircle className="h-4 w-4" />
                              </button>
                              <AnimatePresence mode="wait">
                                {showValues && (
                                  <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="flex items-center gap-1 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded"
                                  >
                                    <DollarSign className="h-4 w-4 text-green-600 dark:text-green-400" />
                                    <span className="text-sm font-medium text-green-800 dark:text-green-200">
                                      {formatCurrency(reservationValue)}
                                    </span>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            </>
                          ) : (
                            <XCircle className="h-5 w-5 text-red-500" />
                          )}
                          <span className={`text-sm font-medium ${
                            reservation.status === 'active' 
                              ? 'text-green-700 dark:text-green-400' 
                              : 'text-red-700 dark:text-red-400'
                          }`}>
                            {reservation.status === 'active' ? 'Confirmada' : 'Cancelada'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {selectedReservation && showEditModal && (
        <EditReservationModal
          isOpen={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            setSelectedReservation(null);
          }}
          reservation={selectedReservation}
          onSave={handleSaveEdit}
        />
      )}

      {selectedReservation && showCancelModal && (
        <Modal
          isOpen={showCancelModal}
          onClose={() => {
            setShowCancelModal(false);
            setSelectedReservation(null);
          }}
          title="Cancelar Reserva"
          size="sm"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/30 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
              <div>
                <h4 className="font-medium text-red-800 dark:text-red-200">
                  Confirmar Cancelamento
                </h4>
                <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                  Tem certeza que deseja cancelar esta reserva? Esta ação não pode ser desfeita.
                </p>
              </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <strong>Cliente:</strong> {selectedReservation.customerName}
                <br />
                <strong>Data:</strong> {format(parseISO(selectedReservation.date), "dd/MM/yyyy")}
                <br />
                <strong>Horário:</strong> {selectedReservation.time}
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={confirmCancelReservation}
                className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
              >
                Confirmar Cancelamento
              </button>
              <button
                onClick={() => {
                  setShowCancelModal(false);
                  setSelectedReservation(null);
                }}
                className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Voltar
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};