import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import type { TimeSlot, Reservation } from '../types/reservation';
import { generateTimeSlots } from '../utils/timeUtils';
import { reservationService } from '../services/reservationService';
import { notificationService } from '../services/notificationService';

interface ReservationContextType {
  timeSlots: TimeSlot[];
  setTimeSlots: React.Dispatch<React.SetStateAction<TimeSlot[]>>;
  reservations: Reservation[];
  setReservations: React.Dispatch<React.SetStateAction<Reservation[]>>;
  addReservation: (reservation: Omit<Reservation, 'id' | 'status'>) => Promise<void>;
  updateReservation: (id: string, updates: Partial<Reservation>) => Promise<void>;
  cancelReservation: (id: string) => Promise<void>;
  updateTimeSlots: (date: Date) => void;
  isLoading: boolean;
  error: string | null;
}

const ReservationContext = createContext<ReservationContextType | undefined>(undefined);

export const ReservationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>(() => {
    const initialSlots = generateTimeSlots(new Date()).map((time) => ({ 
      time, 
      isBooked: false
    }));
    return initialSlots;
  });
  
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReservations = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await reservationService.getReservations();
        setReservations(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch reservations');
      } finally {
        setIsLoading(false);
      }
    };

    fetchReservations();
  }, []);

  const updateTimeSlots = useCallback((date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    const newTimeSlots = generateTimeSlots(date).map((time) => {
      const existingReservation = reservations.find(
        (res) => res.date === dateStr && res.time === time && res.status === 'active'
      );

      return {
        time,
        isBooked: !!existingReservation,
        customerName: existingReservation?.customerName,
        customerPhone: existingReservation?.customerPhone,
        people: existingReservation?.people,
        duration: existingReservation?.duration,
      };
    });

    setTimeSlots(newTimeSlots);
  }, [reservations]);

  const addReservation = useCallback(async (reservation: Omit<Reservation, 'id' | 'status'>) => {
    setIsLoading(true);
    setError(null);
    try {
      const newReservation = await reservationService.createReservation(reservation);
      setReservations(prev => [...prev, newReservation]);
      
      // Show notification for new reservation
      notificationService.newReservation(newReservation);
      
      setTimeSlots(prev =>
        prev.map(slot =>
          slot.time === reservation.time 
            ? { 
                ...slot, 
                isBooked: true,
                customerName: reservation.customerName,
                customerPhone: reservation.customerPhone,
                people: reservation.people,
                duration: reservation.duration
              } 
            : slot
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create reservation');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateReservation = useCallback(async (id: string, updates: Partial<Reservation>) => {
    setIsLoading(true);
    setError(null);
    try {
      const updatedReservation = await reservationService.updateReservation(id, updates);
      setReservations(prev => 
        prev.map(res => 
          res.id === id 
            ? updatedReservation
            : res
        )
      );
      
      // Show notification for updated reservation
      notificationService.reservationUpdated(updatedReservation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update reservation');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const cancelReservation = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const cancelledReservation = await reservationService.cancelReservation(id);
      setReservations(prev => {
        const updatedReservations = prev.map(res =>
          res.id === id ? cancelledReservation : res
        );
        
        const reservation = prev.find(res => res.id === id);
        if (reservation) {
          setTimeSlots(slots =>
            slots.map(slot =>
              slot.time === reservation.time
                ? { time: slot.time, isBooked: false }
                : slot
            )
          );
        }
        
        // Show notification for cancelled reservation
        notificationService.reservationCancelled(cancelledReservation);
        
        return updatedReservations;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to cancel reservation');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value = useMemo(() => ({
    timeSlots,
    setTimeSlots,
    reservations,
    setReservations,
    addReservation,
    updateReservation,
    cancelReservation,
    updateTimeSlots,
    isLoading,
    error,
  }), [timeSlots, reservations, addReservation, updateReservation, cancelReservation, updateTimeSlots, isLoading, error]);

  return (
    <ReservationContext.Provider value={value}>
      {children}
    </ReservationContext.Provider>
  );
};

export const useReservations = () => {
  const context = useContext(ReservationContext);
  if (context === undefined) {
    throw new Error('useReservations must be used within a ReservationProvider');
  }
  return context;
};