import React, { useState, useMemo, useCallback } from 'react';
import type { AppState, Car, DateRange, TimeRange, BookingRecord } from './types';
import { cars as initialCars } from './data';
import DateTimePicker from './components/DateTimePicker';
import CarGallery from './components/CarGallery';
import BookingJourney from './components/BookingJourney';
import AccountModal from './components/AccountModal';
import { CarIcon, UserIcon } from './components/Icons';

const isCarAvailable = (car: Car, dateRange: DateRange): boolean => {
    if (!dateRange.from || !dateRange.to) return false;
    
    for (const booking of car.bookedDates) {
        const bookingFrom = new Date(booking.from);
        bookingFrom.setHours(0,0,0,0);
        const bookingTo = new Date(booking.to);
        bookingTo.setHours(23,59,59,999);

        const requestedFrom = new Date(dateRange.from);
        requestedFrom.setHours(0,0,0,0);
        const requestedTo = new Date(dateRange.to);
        requestedTo.setHours(23,59,59,999);

        if (requestedFrom <= bookingTo && requestedTo >= bookingFrom) {
            return false;
        }
    }
    return true;
};

const Header: React.FC<{ onOpenAccount: () => void }> = ({ onOpenAccount }) => (
    <header className="absolute top-0 left-0 right-0 p-8 z-10">
        <div className="flex items-center justify-between text-white">
            <div className="flex items-center">
                <CarIcon className="w-8 h-8 text-blue-400" />
                <span className="text-2xl font-bold ml-3">Elegance Wheels</span>
            </div>
            <button onClick={onOpenAccount} className="p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Личный кабинет">
                <UserIcon className="w-7 h-7" />
            </button>
        </div>
    </header>
);

const Hero: React.FC<{ onOpenPicker: () => void }> = ({ onOpenPicker }) => {
    return (
        <div className="relative h-screen w-screen flex flex-col items-center justify-center text-center text-white bg-cover bg-center" style={{ backgroundImage: "url('https://avatars.mds.yandex.net/i?id=1f9da76e4ccea9274bf3d1d1e729a257_l-4435546-images-thumbs&n=13')" }}>
            <div className="absolute inset-0 bg-black bg-opacity-60"></div>
            <div className="relative z-10 p-4">
                <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight tracking-tight">Простота в каждом движении</h1>
                <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">Откройте для себя свободу передвижения с нашей эксклюзивной коллекцией автомобилей.</p>
                <button 
                    onClick={onOpenPicker}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                    Куда и когда вы хотите поехать?
                </button>
            </div>
        </div>
    );
};


const App: React.FC = () => {
    const [cars, setCars] = useState<Car[]>(initialCars);
    const [isPickerOpen, setIsPickerOpen] = useState(false);
    const [isAccountOpen, setIsAccountOpen] = useState(false);
    const [userBookings, setUserBookings] = useState<BookingRecord[]>([]);
    
    const [appState, setAppState] = useState<AppState>({
        step: 'HOME',
        dateRange: { from: null, to: null },
        timeRange: { from: 9, to: 18 },
        selectedCar: null,
    });

    const carsWithAvailability = useMemo(() => {
        if (!appState.dateRange.from || !appState.dateRange.to) return [];
        return cars.map(car => ({
            ...car,
            isAvailable: isCarAvailable(car, appState.dateRange)
        }));
    }, [cars, appState.dateRange]);

    const handleFind = (dateRange: DateRange, timeRange: TimeRange) => {
        setAppState(prev => ({ ...prev, step: 'GALLERY', dateRange, timeRange }));
        setIsPickerOpen(false);
    };

    const handleSelectCar = (car: Car) => {
        setAppState(prev => ({ ...prev, step: 'DETAILS', selectedCar: car }));
    };

    const handleBackToGallery = () => {
        setAppState(prev => ({ ...prev, step: 'GALLERY', selectedCar: null }));
    };

    const handleBackToHome = () => {
         setAppState(prev => ({ ...prev, step: 'HOME', dateRange: { from: null, to: null } }));
    };

    const handleConfirmBooking = useCallback((details: { car: Car; dateRange: DateRange; totalPrice: number }) => {
        const { car: bookedCar, dateRange, totalPrice } = details;
        if (!dateRange.from || !dateRange.to) return;
        
        // Update car's booked dates
        setCars(prevCars => {
            return prevCars.map(car => {
                if (car.id === bookedCar.id) {
                    return {
                        ...car,
                        bookedDates: [
                            ...car.bookedDates,
                            { from: dateRange.from!, to: dateRange.to! }
                        ]
                    };
                }
                return car;
            });
        });

        // Add to user's booking history
        const newBooking: BookingRecord = {
            id: `${bookedCar.id}-${dateRange.from.getTime()}`,
            carName: bookedCar.name,
            carImage: bookedCar.images[0],
            dateRange: dateRange,
            totalPrice: totalPrice,
        };
        setUserBookings(prev => [newBooking, ...prev]);

    }, []);

    const renderContent = () => {
        switch (appState.step) {
            case 'HOME':
                return <Hero onOpenPicker={() => setIsPickerOpen(true)} />;
            case 'GALLERY':
                return <CarGallery cars={carsWithAvailability} dateRange={appState.dateRange} onSelectCar={handleSelectCar} onBack={handleBackToHome}/>;
            case 'DETAILS':
                if (!appState.selectedCar) return null;
                return <BookingJourney 
                            car={appState.selectedCar} 
                            dateRange={appState.dateRange} 
                            timeRange={appState.timeRange}
                            onBack={handleBackToGallery} 
                            onConfirmBooking={handleConfirmBooking}
                        />;
            default:
                return <Hero onOpenPicker={() => setIsPickerOpen(true)} />;
        }
    };

    return (
        <div className="bg-black">
            <Header onOpenAccount={() => setIsAccountOpen(true)} />
            {renderContent()}
            {isPickerOpen && <DateTimePicker onClose={() => setIsPickerOpen(false)} onFind={handleFind} />}
            {isAccountOpen && <AccountModal bookings={userBookings} onClose={() => setIsAccountOpen(false)} />}
        </div>
    );
};

export default App;
