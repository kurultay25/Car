import React, { useState, useMemo } from 'react';
import type { Car, DateRange, TimeRange, UserDetails } from '../types';
import { SeatIcon, TransmissionIcon, FuelIcon, UnlimitedMileageIcon, FullTankIcon, CheckCircleIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface BookingJourneyProps {
    car: Car;
    dateRange: DateRange;
    timeRange: TimeRange;
    onBack: () => void;
    onConfirmBooking: (details: { car: Car; dateRange: DateRange; totalPrice: number }) => void;
}

type JourneyStep = 'DETAILS' | 'FORM' | 'PAYMENT' | 'CONFIRMED';

const BookingJourney: React.FC<BookingJourneyProps> = ({ car, dateRange, timeRange, onBack, onConfirmBooking }) => {
    const [step, setStep] = useState<JourneyStep>('DETAILS');
    const [extras, setExtras] = useState({ gps: false, childSeat: false });
    const [userDetails, setUserDetails] = useState<UserDetails>({ name: '', phone: '', email: ''});
    const [isProcessing, setIsProcessing] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % car.images.length);
    const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + car.images.length) % car.images.length);

    const days = useMemo(() => {
        if (!dateRange.from || !dateRange.to) return 0;
        return Math.ceil((dateRange.to.getTime() - dateRange.from.getTime()) / (1000 * 3600 * 24)) + 1;
    }, [dateRange]);

    const totalCost = useMemo(() => {
        const carCost = car.pricePerDay * days;
        const extrasCost = (extras.gps ? 10 : 0) + (extras.childSeat ? 15 : 0);
        return carCost + extrasCost;
    }, [car, days, extras]);
    
    const handleBooking = () => {
        setIsProcessing(true);
        setTimeout(() => {
            onConfirmBooking({ car, dateRange, totalPrice: totalCost });
            setIsProcessing(false);
            setStep('CONFIRMED');
        }, 2000);
    };

    const renderContent = () => {
        switch (step) {
            case 'DETAILS':
                return (
                    <>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2">
                                <div className="relative">
                                    <img src={car.images[currentImageIndex]} alt={car.name} className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"/>
                                    <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all"><ChevronLeftIcon/></button>
                                    <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all"><ChevronRightIcon/></button>
                                </div>
                                <div className="mt-8">
                                    <h3 className="text-2xl font-bold mb-4">Условия аренды</h3>
                                    <div className="flex space-x-8 text-gray-300">
                                        <div className="flex items-center space-x-3"><UnlimitedMileageIcon className="w-8 h-8 text-blue-400"/><span>Неограниченный пробег</span></div>
                                        <div className="flex items-center space-x-3"><FullTankIcon className="w-8 h-8 text-blue-400"/><span>Полный бак при возврате</span></div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-[#1c1c1e] p-8 rounded-2xl shadow-lg">
                                <div className="flex items-baseline justify-between">
                                    <h2 className="text-3xl font-black text-white">{car.name}</h2>
                                </div>
                                <div className="flex items-center space-x-6 text-gray-400 my-4">
                                  <div className="flex items-center"><SeatIcon className="w-5 h-5 mr-2"/> {car.specs.seats}</div>
                                  <div className="flex items-center"><TransmissionIcon className="w-5 h-5 mr-2"/> {car.specs.transmission}</div>
                                  <div className="flex items-center"><FuelIcon className="w-5 h-5 mr-2"/> {car.specs.fuel}</div>
                                </div>
                                
                                <h3 className="text-xl font-bold mt-8 mb-4">Дополнительные опции</h3>
                                <div className="space-y-3">
                                    <label className="flex items-center justify-between p-4 bg-[#2c2c2e] rounded-lg cursor-pointer hover:bg-gray-700 transition-colors">
                                        <span>GPS-навигатор</span>
                                        <div className="flex items-center">
                                            <span className="text-blue-400 mr-4 font-semibold">$10</span>
                                            <input type="checkbox" checked={extras.gps} onChange={e => setExtras({...extras, gps: e.target.checked})} className="form-checkbox h-5 w-5 text-blue-600 bg-gray-800 border-gray-600 rounded focus:ring-blue-500"/>
                                        </div>
                                    </label>
                                    <label className="flex items-center justify-between p-4 bg-[#2c2c2e] rounded-lg cursor-pointer hover:bg-gray-700 transition-colors">
                                        <span>Детское кресло</span>
                                        <div className="flex items-center">
                                            <span className="text-blue-400 mr-4 font-semibold">$15</span>
                                            <input type="checkbox" checked={extras.childSeat} onChange={e => setExtras({...extras, childSeat: e.target.checked})} className="form-checkbox h-5 w-5 text-blue-600 bg-gray-800 border-gray-600 rounded focus:ring-blue-500"/>
                                        </div>
                                    </label>
                                </div>
                                <div className="border-t border-gray-700 my-6"></div>
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-xl text-gray-400">Итого:</span>
                                    <span className="text-4xl font-extrabold text-white">${totalCost.toLocaleString()}</span>
                                </div>
                                <button onClick={() => setStep('FORM')} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-4 rounded-lg transition-all duration-300 transform hover:scale-105">
                                    Забронировать
                                </button>
                            </div>
                        </div>
                    </>
                );
            case 'FORM':
                return (
                    <div className="max-w-2xl mx-auto bg-[#1c1c1e] p-8 rounded-2xl">
                         <button onClick={() => setStep('DETAILS')} className="mb-6 text-blue-400 hover:text-blue-300 transition-colors">&larr; Назад к деталям</button>
                        <h2 className="text-3xl font-bold mb-6">Ваши данные</h2>
                        <form onSubmit={(e) => { e.preventDefault(); setStep('PAYMENT'); }} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Имя</label>
                                <input type="text" value={userDetails.name} onChange={e => setUserDetails({...userDetails, name: e.target.value})} required className="w-full bg-[#2c2c2e] border border-gray-600 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500"/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Телефон</label>
                                <input type="tel" value={userDetails.phone} onChange={e => setUserDetails({...userDetails, phone: e.target.value})} required className="w-full bg-[#2c2c2e] border border-gray-600 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500"/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                                <input type="email" value={userDetails.email} onChange={e => setUserDetails({...userDetails, email: e.target.value})} required className="w-full bg-[#2c2c2e] border border-gray-600 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500"/>
                            </div>
                            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105">
                                Перейти к оплате
                            </button>
                        </form>
                    </div>
                );
            case 'PAYMENT':
                 return (
                    <div className="max-w-2xl mx-auto bg-[#1c1c1e] p-8 rounded-2xl text-center">
                        <button onClick={() => setStep('FORM')} className="float-left mb-6 text-blue-400 hover:text-blue-300 transition-colors">&larr; Назад</button>
                        <div className="clear-both"></div>
                        <h2 className="text-3xl font-bold mb-4">Оплата</h2>
                        <p className="text-gray-400 mb-2">Сумма к оплате:</p>
                        <p className="text-5xl font-extrabold text-blue-400 mb-8">${totalCost.toLocaleString()}</p>
                        <button onClick={handleBooking} disabled={isProcessing} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-4 rounded-lg transition-all duration-300 disabled:bg-gray-500 flex items-center justify-center">
                            {isProcessing ? (
                                <><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>Обработка...</>
                            ) : (
                                'Оплатить через Kaspi Pay'
                            )}
                        </button>
                    </div>
                );
            case 'CONFIRMED':
                return (
                    <div className="max-w-2xl mx-auto bg-[#1c1c1e] p-8 rounded-2xl text-center">
                        <CheckCircleIcon className="w-24 h-24 text-green-500 mx-auto mb-6"/>
                        <h2 className="text-4xl font-black text-white mb-4">Бронирование подтверждено!</h2>
                        <p className="text-gray-400 text-lg mb-8">Спасибо, {userDetails.name}! Информация о вашем бронировании отправлена на {userDetails.email}.</p>
                        <p className="text-gray-300">Автомобиль <span className="font-bold text-white">{car.name}</span> зарезервирован для вас c {dateRange.from?.toLocaleDateString()} до {dateRange.to?.toLocaleDateString()}.</p>
                    </div>
                );
        }
    };
    
    return (
        <div className="min-h-screen bg-black text-white p-4 sm:p-8">
            <div className="max-w-7xl mx-auto">
                {step !== 'CONFIRMED' && step !== 'PAYMENT' && (
                    <button onClick={onBack} className="mb-8 text-blue-400 hover:text-blue-300 transition-colors">&larr; Назад к галерее</button>
                )}
                {renderContent()}
            </div>
        </div>
    );
};

export default BookingJourney;
