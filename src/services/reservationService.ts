import { supabase } from '../lib/supabase';
import type { Reservation } from '../types/reservation';

export const reservationService = {
  async createReservation(reservation: Omit<Reservation, 'id' | 'status'>) {
    const { data, error } = await supabase
      .from('reservations')
      .insert({
        customer_name: reservation.customerName,
        customer_phone: reservation.customerPhone,
        date: reservation.date,
        time: reservation.time,
        people: reservation.people,
        duration: reservation.duration,
        status: 'active'
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getReservations() {
    const { data, error } = await supabase
      .from('reservations')
      .select('*')
      .order('date', { ascending: true });

    if (error) throw error;
    return data;
  },

  async updateReservation(id: string, updates: Partial<Reservation>) {
    const { data, error } = await supabase
      .from('reservations')
      .update({
        customer_name: updates.customerName,
        customer_phone: updates.customerPhone,
        date: updates.date,
        time: updates.time,
        people: updates.people,
        duration: updates.duration,
        status: updates.status
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async cancelReservation(id: string) {
    const { data, error } = await supabase
      .from('reservations')
      .update({ status: 'cancelled' })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};