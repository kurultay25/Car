import React from 'react';
import type { Car, DateRange } from '../types';
import { SeatIcon, TransmissionIcon, FuelIcon } from './Icons';

interface CarWithAvailability extends Car {
  isAvailable: boolean;
}

interface CarGalleryProps {
  cars: CarWithAvailability[];
  dateRange: DateRange;
  onSelectCar: (car: Car) => void;
  onBack: () => void;
}

const CarCard: React.FC<{ car: CarWithAvailability; onSelectCar: (car: Car) => void; days: number }> = ({ car, onSelectCar, days }) => {
  return (
    <div 
        className={`bg-[#1c1c1e] rounded-2xl overflow-hidden shadow-lg transition-all duration-300 relative ${car.isAvailable ? 'transform hover:-translate-y-2 cursor-pointer' : 'opacity-50'}`} 
        onClick={() => car.isAvailable && onSelectCar(car)}
    >
      {!car.isAvailable && (
        <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center z-10 select-none">
            <span className="text-white text-2xl font-bold border-2 border-white px-6 py-2 rounded-lg transform -rotate-12">Забронировано</span>
        </div>
      )}
      <img src={car.images[0]} alt={car.name} className={`w-full h-64 object-cover ${!car.isAvailable ? 'filter grayscale' : ''}`}/>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-2">{car.name}</h3>
        <div className="flex items-center space-x-6 text-gray-300 mb-4">
          <div className="flex items-center"><SeatIcon className="w-5 h-5 mr-2"/> {car.specs.seats} Места</div>
          <div className="flex items-center"><TransmissionIcon className="w-5 h-5 mr-2"/> {car.specs.transmission}</div>
          <div className="flex items-center"><FuelIcon className="w-5 h-5 mr-2"/> {car.specs.fuel}</div>
        </div>
        <div className="text-right">
          <p className="text-gray-400 text-sm">Цена за период</p>
          <p className="text-3xl font-extrabold text-blue-400">${(car.pricePerDay * days).toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};


const CarGallery: React.FC<CarGalleryProps> = ({ cars, dateRange, onSelectCar, onBack }) => {
    const days = dateRange.to && dateRange.from ? Math.ceil((dateRange.to.getTime() - dateRange.from.getTime()) / (1000 * 3600 * 24)) + 1 : 0;
    
    // Sort cars to show available ones first
    const sortedCars = [...cars].sort((a, b) => (b.isAvailable ? 1 : 0) - (a.isAvailable ? 1 : 0));

    return (
        <div className="min-h-screen bg-black text-white p-4 sm:p-8">
            <div className="max-w-7xl mx-auto">
                <button onClick={onBack} className="mb-8 text-blue-400 hover:text-blue-300 transition-colors">&larr; Назад к выбору даты</button>
                <h1 className="text-4xl md:text-5xl font-black mb-2">Выберите автомобиль</h1>
                <p className="text-lg text-gray-400 mb-12">
                    На период с {dateRange.from?.toLocaleDateString()} по {dateRange.to?.toLocaleDateString()} ({days} дней)
                </p>
                
                {cars.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {sortedCars.map(car => <CarCard key={car.id} car={car} onSelectCar={onSelectCar} days={days} />)}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-[#1c1c1e] rounded-2xl">
                        <h2 className="text-3xl font-bold text-gray-300">Что-то пошло не так</h2>
                        <p className="text-gray-500 mt-2">Не удалось загрузить автомобили. Попробуйте вернуться назад.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CarGallery;
