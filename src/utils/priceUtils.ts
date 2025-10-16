import { TRACK_PRICES } from '../constants/prices';
import type { Reservation } from '../types/reservation';

export const calculateReservationValue = (reservation: Reservation): number => {
  const price = TRACK_PRICES.find(p => {
    const duration = reservation.duration.includes('(')
      ? reservation.duration.split('(')[0].trim()
      : reservation.duration;
    return p.duration === duration;
  });

  if (!price) return 0;

  // Parse price string (e.g., "R$58,00" -> 5800)
  const basePrice = parseInt(price.price.replace(/\D/g, ''));
  // Convert to actual price (58.00)
  const pricePerPerson = basePrice / 100;
  // Calculate total
  return pricePerPerson * reservation.people;
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
};