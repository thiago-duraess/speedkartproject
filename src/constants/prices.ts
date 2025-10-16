export const TRACK_PRICES = [
  { duration: '10 minutos', price: 'R$58,00' },
  { duration: '15 minutos', price: 'R$75,00' },
  { duration: '20 minutos', price: 'R$85,00' },
  { duration: '30 minutos', price: 'R$110,00' },
  { duration: '60 minutos', price: 'R$190,00' },
] as const;

export type TrackPrice = typeof TRACK_PRICES[number];