import React, { useState } from 'react';
import { X, MapPin, Phone, Clock, Users } from 'lucide-react';
import { Modal } from './ui/Modal';
import { SecondTimeSlotSelector } from './SecondTimeSlotSelector';
import { ReservationConfirmationModal } from './ReservationConfirmationModal';
import { isWeekend } from '../utils/timeUtils';
import { useReservations } from '../contexts/ReservationContext';
import { TRACK_PRICES } from '../constants/prices';
import type { TimeSlot } from '../types/reservation';
import { motion } from 'framer-motion';

interface ReservationFormProps {
  selectedTime: string;
  selectedDate: Date;
  onCancel: () => void;
  timeSlots: TimeSlot[];
}

interface DurationButtonProps {
  duration: string;
  selected: boolean;
  onClick: () => void;
  price: string;
}

const DurationButton: React.FC<DurationButtonProps> = ({ duration, selected, onClick, price }) => {
  const [showPrice, setShowPrice] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setShowPrice(true)}
      onMouseLeave={() => setShowPrice(false)}
      className={`relative p-3 rounded-lg border transition-colors ${
        selected
          ? 'bg-blue-600 text-white border-blue-700'
          : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500'
      }`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <span className={`block transition-opacity ${showPrice ? 'opacity-0' : 'opacity-100'}`}>
        {duration}
      </span>
      <span
        className={`absolute inset-0 flex items-center justify-center transition-opacity ${
          showPrice ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {price}
      </span>
    </motion.button>
  );
};

export const ReservationForm: React.FC<ReservationFormProps> = ({
  selectedTime,
  selectedDate,
  onCancel,
  timeSlots,
}) => {
  const { addReservation } = useReservations();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [people, setPeople] = useState(1);
  const [duration, setDuration] = useState<string | null>(null);
  const [showLargeGroupInfo, setShowLargeGroupInfo] = useState(false);
  const [secondTimeSlot, setSecondTimeSlot] = useState<string | null>(null);
  const [showSecondTimeSlot, setShowSecondTimeSlot] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && phone.trim() && duration) {
      setShowConfirmation(true);
    }
  };

  const handleConfirmReservation = () => {
    if (name.trim() && phone.trim() && duration) {
      addReservation({
        time: selectedTime,
        customerName: name,
        customerPhone: phone,
        people,
        duration: duration === '60 minutos' ? '30 minutos (1/2)' : duration,
        date: selectedDate.toISOString().split('T')[0],
      });

      if (duration === '60 minutos' && secondTimeSlot) {
        addReservation({
          time: secondTimeSlot,
          customerName: name,
          customerPhone: phone,
          people,
          duration: '30 minutos (2/2)',
          date: selectedDate.toISOString().split('T')[0],
        });
      }

      onCancel();
    }
  };

  const handleDurationSelect = (selectedDuration: string) => {
    setDuration(selectedDuration);
    if (selectedDuration === '60 minutos') {
      setShowSecondTimeSlot(true);
    } else {
      setShowSecondTimeSlot(false);
      setSecondTimeSlot(null);
    }
  };

  const isCurrentDateWeekend = isWeekend(selectedDate);
  const showWeekendWarning = isCurrentDateWeekend && people < 6;

  return (
    <>
      <Modal isOpen={true} onClose={onCancel} title="Nova Reserva" size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Nome Completo
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Telefone Celular
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Quantidade de Pessoas
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                max="12"
                value={people}
                onChange={(e) => setPeople(parseInt(e.target.value, 10))}
                className="w-24 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
              {people >= 12 && (
                <button
                  type="button"
                  onClick={() => setShowLargeGroupInfo(true)}
                  className="ml-2 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors dark:bg-blue-900 dark:text-blue-300"
                >
                  Mais de 12 pessoas?
                </button>
              )}
            </div>
          </div>

          {showWeekendWarning && (
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <p className="text-yellow-800 dark:text-yellow-200">
                Lembrete: Corridas com menos de 6 pessoas poderão ser adicionados outras pessoas que já estejam aguardando na fila de espera
              </p>
            </div>
          )}

          {!showSecondTimeSlot && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Duração
              </label>
              <div className="grid grid-cols-2 gap-2">
                {TRACK_PRICES.map((price) => (
                  <DurationButton
                    key={price.duration}
                    duration={price.duration}
                    selected={duration === price.duration}
                    onClick={() => handleDurationSelect(price.duration)}
                    price={price.price}
                  />
                ))}
              </div>
            </div>
          )}

          {duration === '60 minutos' && !showSecondTimeSlot && (
            <div className="p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
              <p className="text-blue-800 dark:text-blue-200 font-medium">
                O tempo de 60 minutos são divididos em 2 X 30min
              </p>
            </div>
          )}

          {showSecondTimeSlot && (
            <SecondTimeSlotSelector
              availableTimeSlots={timeSlots}
              onSelect={setSecondTimeSlot}
              onCancel={() => {
                setShowSecondTimeSlot(false);
                setDuration(null);
              }}
              selectedTime={secondTimeSlot || undefined}
              firstSelectedTime={selectedTime}
            />
          )}

          <div className="flex gap-3 mt-6">
            <button
              type="submit"
              disabled={!duration || (duration === '60 minutos' && !secondTimeSlot)}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed dark:disabled:bg-gray-600"
            >
              Confirmar Reserva
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
            >
              Cancelar
            </button>
          </div>
        </form>
      </Modal>

      <ReservationConfirmationModal
        isOpen={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        onConfirm={handleConfirmReservation}
        data={{
          name,
          phone,
          people,
          duration,
          date: selectedDate,
          time: selectedTime,
          secondTimeSlot,
        }}
      />

      {showLargeGroupInfo && (
        <Modal
          isOpen={showLargeGroupInfo}
          onClose={() => setShowLargeGroupInfo(false)}
          title="Grupos Grandes"
          size="md"
        >
          <div className="space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h4 className="font-semibold text-blue-800 dark:text-blue-200">Localização</h4>
              </div>
              <p className="text-blue-700 dark:text-blue-300 font-medium">
                SHOPPING PARK EUROPEU
              </p>
              <p className="text-blue-700 dark:text-blue-300">
                Estacionamento SUBSOLO - Entrada
              </p>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h4 className="font-semibold text-blue-800 dark:text-blue-200">Fale Conosco</h4>
              </div>
              <p className="text-blue-700 dark:text-blue-300 font-medium">
                (49) 9 9165-4414
              </p>
            </div>

            <p className="text-gray-700 dark:text-gray-300">
              Para grupos com mais de 12 pessoas, entre em contato conosco diretamente.
            </p>

            <button
              type="button"
              onClick={() => setShowLargeGroupInfo(false)}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Entendi
            </button>
          </div>
        </Modal>
      )}
    </>
  );
};