// Memoize time slots generation
const memoizedTimeSlots = new Map<string, string[]>();

export const generateTimeSlots = (date: Date = new Date()): string[] => {
  const dateKey = date.toISOString().split('T')[0];
  
  if (memoizedTimeSlots.has(dateKey)) {
    return memoizedTimeSlots.get(dateKey)!;
  }

  if (isNationalHoliday(date)) {
    return [];
  }

  const specialDate = isSpecialDate(date);
  if (specialDate.isSpecial && specialDate.hours) {
    const slots = generateTimeSlotsForRange(specialDate.hours.start, specialDate.hours.end);
    memoizedTimeSlots.set(dateKey, slots);
    return slots;
  }

  const day = date.getDay();
  let slots: string[];
  
  if (day === 0) {
    slots = generateTimeSlotsForRange(BUSINESS_HOURS.sunday.start, BUSINESS_HOURS.sunday.end);
  } else if (day === 6) {
    slots = generateTimeSlotsForRange(BUSINESS_HOURS.saturday.start, BUSINESS_HOURS.saturday.end);
  } else {
    slots = generateTimeSlotsForRange(BUSINESS_HOURS.weekdays.start, BUSINESS_HOURS.weekdays.end);
  }

  memoizedTimeSlots.set(dateKey, slots);
  return slots;
};

// Pre-calculate business hours ranges
const generateTimeSlotsForRange = (() => {
  const cache = new Map<string, string[]>();
  
  return (start: number, end: number): string[] => {
    const key = `${start}-${end}`;
    if (cache.has(key)) {
      return [...cache.get(key)!];
    }

    const slots: string[] = [];
    let hour = Math.floor(start);
    let minute = (start % 1) * 60;

    while (hour < Math.floor(end) || (hour === Math.floor(end) && minute <= (end % 1) * 60)) {
      slots.push(`${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`);
      minute += 30;
      if (minute >= 60) {
        minute = 0;
        hour += 1;
      }
    }

    cache.set(key, slots);
    return slots;
  };
})();

// Constants
export const BUSINESS_HOURS: WeekSchedule = {
  weekdays: { start: 15, end: 21.5 },
  saturday: { start: 14, end: 22 },
  sunday: { start: 14, end: 19.5 }
};

// Special dates with different business hours
export const SPECIAL_DATES = [
  { day: 24, month: 12, hours: { start: 13, end: 16.5 } },
  { day: 31, month: 12, hours: { start: 13, end: 16.5 } },
];

// Brazilian national holidays and special dates
export const NATIONAL_HOLIDAYS = [
  { day: 25, month: 12 },
  { day: 1, month: 1 },
];

// Optimized date checking functions
export const isNationalHoliday = (date: Date): boolean => {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  return NATIONAL_HOLIDAYS.some(holiday => holiday.day === day && holiday.month === month);
};

export const isSpecialDate = (date: Date): { isSpecial: boolean; hours?: BusinessHours } => {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const specialDate = SPECIAL_DATES.find(special => special.day === day && special.month === month);
  return specialDate ? { isSpecial: true, hours: specialDate.hours } : { isSpecial: false };
};

export const isWeekend = (date: Date): boolean => {
  const day = date.getDay();
  return day === 0 || day === 6;
};

export const isMonday = (date: Date): boolean => {
  return date.getDay() === 1;
};

export const isHolidayMonth = (date: Date): boolean => {
  const month = date.getMonth();
  return month === 11 || month === 0;
};

export const isAvailableDay = (date: Date): boolean => {
  if (isNationalHoliday(date)) return false;
  if (isMonday(date)) return isHolidayMonth(date);
  return true;
};