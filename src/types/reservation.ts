export type TimeSlot = {
  time: string;
  isBooked: boolean;
  customerName?: string;
  customerPhone?: string;
  people?: number;
  duration?: string;
};

export type Reservation = {
  id: string;
  time: string;
  customerName: string;
  customerPhone: string;
  people: number;
  duration: string;
  date: string;
  status: 'active' | 'cancelled';
};

export type BusinessHours = {
  start: number;
  end: number;
};

export type WeekSchedule = {
  weekdays: BusinessHours;
  saturday: BusinessHours;
  sunday: BusinessHours;
};