import { format, isAfter, isBefore, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

/**
 * Formata uma data para exibição no formato brasileiro
 */
export const formatDateBR = (date: Date): string => {
  return format(date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
};

/**
 * Verifica se uma data está entre duas outras datas
 */
export const isDateBetween = (date: Date, startDate: Date, endDate: Date): boolean => {
  return isAfter(date, startDate) && isBefore(date, endDate);
};

/**
 * Verifica se duas datas são o mesmo dia
 */
export const isSameDate = (date1: Date, date2: Date): boolean => {
  return isSameDay(date1, date2);
};