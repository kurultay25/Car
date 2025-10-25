import React from 'react';
import type { BookingRecord } from '../types';

interface AccountModalProps {
    bookings: BookingRecord[];
    onClose: () => void;
}

const AccountModal: React.FC<AccountModalProps> = ({ bookings, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 transition-opacity duration-300" onClick={onClose}>
            <div className="bg-[#1c1c1e] rounded-2xl shadow-2xl p-6 md:p-8 text-white w-full max-w-2xl mx-4 max-h-[80vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-6 flex-shrink-0">
                    <h2 className="text-2xl font-bold">Мои бронирования</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl transition-colors">&times;</button>
                </div>
                
                <div className="overflow-y-auto space-y-4 pr-2">
                    {bookings.length > 0 ? (
                        bookings.map(booking => (
                            <div key={booking.id} className="bg-[#2c2c2e] rounded-lg p-4 flex items-center space-x-4">
                                <img src={booking.carImage} alt={booking.carName} className="w-32 h-20 object-cover rounded-md flex-shrink-0"/>
                                <div className="flex-grow">
                                    <h3 className="font-bold text-lg">{booking.carName}</h3>
                                    <p className="text-sm text-gray-400">
                                        {booking.dateRange.from?.toLocaleDateString()} &ndash; {booking.dateRange.to?.toLocaleDateString()}
                                    </p>
                                </div>
                                <div className="text-right flex-shrink-0">
                                    <p className="text-gray-400 text-sm">Итого</p>
                                    <p className="font-bold text-xl text-blue-400">${booking.totalPrice.toLocaleString()}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-gray-500">У вас пока нет бронирований.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AccountModal;
