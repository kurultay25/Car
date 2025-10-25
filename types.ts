import type { ReactNode } from 'react';

export interface Car {
  id: number;
  name: string;
  pricePerDay: number;
  images: string[];
  specs: {
    seats: number;
    transmission: 'Автомат' | 'Механика';
    fuel: 'Бензин' | 'Электро';
  };
  bookedDates: { from: Date; to: Date }[];
}

export interface DateRange {
  from: Date | null;
  to: Date | null;
}

export interface TimeRange {
    from: number;
    to: number;
}

export interface Booking {
  car: Car;
  dateRange: DateRange;
  timeRange: TimeRange;
  extras: {
    gps: boolean;
    childSeat: boolean;
  };
  totalPrice: number;
}

export interface UserDetails {
    name: string;
    phone: string;
    email: string;
}

export interface IconProps {
  className?: string;
}

export interface AppState {
  step: 'HOME' | 'GALLERY' | 'DETAILS';
  dateRange: DateRange;
  timeRange: TimeRange;
  selectedCar: Car | null;
}

export interface BookingRecord {
  id: string;
  carName: string;
  carImage: string;
  dateRange: DateRange;
  totalPrice: number;
}
