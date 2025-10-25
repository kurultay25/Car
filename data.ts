
import type { Car } from './types';

export const cars: Car[] = [
  {
    id: 1,
    name: 'Tesla Model S',
    pricePerDay: 150,
    images: ['https://picsum.photos/seed/tesla1/1200/800', 'https://picsum.photos/seed/tesla2/1200/800', 'https://picsum.photos/seed/tesla3/1200/800'],
    specs: {
      seats: 5,
      transmission: 'Автомат',
      fuel: 'Электро',
    },
    bookedDates: [
      { from: new Date(2024, 7, 10), to: new Date(2024, 7, 15) },
      { from: new Date(2024, 7, 20), to: new Date(2024, 7, 22) },
    ],
  },
  {
    id: 2,
    name: 'BMW M4',
    pricePerDay: 200,
    images: ['https://picsum.photos/seed/bmw1/1200/800', 'https://picsum.photos/seed/bmw2/1200/800', 'https://picsum.photos/seed/bmw3/1200/800'],
    specs: {
      seats: 4,
      transmission: 'Автомат',
      fuel: 'Бензин',
    },
    bookedDates: [
      { from: new Date(2024, 7, 5), to: new Date(2024, 7, 9) },
    ],
  },
  {
    id: 3,
    name: 'Audi R8',
    pricePerDay: 300,
    images: ['https://picsum.photos/seed/audi1/1200/800', 'https://picsum.photos/seed/audi2/1200/800', 'https://picsum.photos/seed/audi3/1200/800'],
    specs: {
      seats: 2,
      transmission: 'Автомат',
      fuel: 'Бензин',
    },
    bookedDates: [
      { from: new Date(2024, 7, 1), to: new Date(2024, 7, 4) },
      { from: new Date(2024, 7, 25), to: new Date(2024, 7, 28) },
    ],
  },
  {
    id: 4,
    name: 'Mercedes-Benz G-Class',
    pricePerDay: 250,
    images: ['https://picsum.photos/seed/merc1/1200/800', 'https://picsum.photos/seed/merc2/1200/800', 'https://picsum.photos/seed/merc3/1200/800'],
    specs: {
      seats: 5,
      transmission: 'Автомат',
      fuel: 'Бензин',
    },
    bookedDates: [],
  },
    {
    id: 5,
    name: 'Porsche 911',
    pricePerDay: 280,
    images: ['https://picsum.photos/seed/porsche1/1200/800', 'https://picsum.photos/seed/porsche2/1200/800', 'https://picsum.photos/seed/porsche3/1200/800'],
    specs: {
      seats: 4,
      transmission: 'Автомат',
      fuel: 'Бензин',
    },
    bookedDates: [
      { from: new Date(2024, 8, 1), to: new Date(2024, 8, 5) },
    ],
  },
  {
    id: 6,
    name: 'Ford Mustang',
    pricePerDay: 120,
    images: ['https://picsum.photos/seed/mustang1/1200/800', 'https://picsum.photos/seed/mustang2/1200/800', 'https://picsum.photos/seed/mustang3/1200/800'],
    specs: {
      seats: 4,
      transmission: 'Механика',
      fuel: 'Бензин',
    },
    bookedDates: [],
  },
];
