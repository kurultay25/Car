
import React, { useState, useMemo } from 'react';
import type { DateRange, TimeRange } from '../types';
import { CalendarIcon, ClockIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface DateTimePickerProps {
    onClose: () => void;
    onFind: (dateRange: DateRange, timeRange: TimeRange) => void;
}

const MONTH_NAMES = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
const DAY_NAMES = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

const DateTimePicker: React.FC<DateTimePickerProps> = ({ onClose, onFind }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [dateRange, setDateRange] = useState<DateRange>({ from: null, to: null });
    const [timeRange, setTimeRange] = useState<TimeRange>({ from: 9, to: 18 });

    const handleDateClick = (day: Date) => {
        if (!dateRange.from || (dateRange.from && dateRange.to)) {
            setDateRange({ from: day, to: null });
        } else if (dateRange.from && !dateRange.to) {
            if (day < dateRange.from) {
                setDateRange({ from: day, to: dateRange.from });
            } else {
                setDateRange({ from: dateRange.from, to: day });
            }
        }
    };

    const calendarGrid = useMemo(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const adjustedFirstDay = (firstDayOfMonth === 0) ? 6 : firstDayOfMonth - 1;

        let days = [];
        for (let i = 0; i < adjustedFirstDay; i++) {
            days.push(null);
        }
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(new Date(year, month, i));
        }
        return days;
    }, [currentDate]);

    const changeMonth = (offset: number) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(newDate.getMonth() + offset);
            return newDate;
        });
    };
    
    const isDateSelected = (day: Date | null) => {
        if (!day || !dateRange.from) return false;
        if (dateRange.to) {
            return day >= dateRange.from && day <= dateRange.to;
        }
        return day.toDateString() === dateRange.from.toDateString();
    };

    const isDateInRange = (day: Date | null) => {
        if (!day || !dateRange.from || !dateRange.to) return false;
        return day > dateRange.from && day < dateRange.to;
    }
    
    const isPast = (day: Date | null) => {
        if(!day) return false;
        const today = new Date();
        today.setHours(0,0,0,0);
        return day < today;
    }

    const formatTime = (hour: number) => `${String(hour).padStart(2, '0')}:00`;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 transition-opacity duration-300" onClick={onClose}>
            <div className="bg-[#1c1c1e] rounded-2xl shadow-2xl p-6 md:p-8 text-white w-full max-w-lg mx-4" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">Выберите период</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">&times;</button>
                </div>

                {/* Calendar */}
                <div className="bg-[#2c2c2e] p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                        <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-700 transition-colors"><ChevronLeftIcon /></button>
                        <h3 className="font-semibold text-lg">{MONTH_NAMES[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
                        <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-700 transition-colors"><ChevronRightIcon /></button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center text-sm text-gray-400 mb-2">
                        {DAY_NAMES.map(day => <div key={day}>{day}</div>)}
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                        {calendarGrid.map((day, index) => {
                             const isSelected = isDateSelected(day);
                             const isInRange = isDateInRange(day);
                             const isPastDay = isPast(day);
                             const isStart = day && dateRange.from && day.toDateString() === dateRange.from.toDateString();
                             const isEnd = day && dateRange.to && day.toDateString() === dateRange.to.toDateString();
                            
                            return (
                                <div key={index} className={`relative flex items-center justify-center h-10 ${isInRange ? 'bg-blue-800' : ''} ${isStart ? 'bg-blue-600 rounded-l-full' : ''} ${isEnd ? 'bg-blue-600 rounded-r-full' : ''}`}>
                                  {day && (
                                    <button
                                        onClick={() => !isPastDay && handleDateClick(day)}
                                        disabled={isPastDay}
                                        className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200
                                            ${isPastDay ? 'text-gray-600 cursor-not-allowed' : 'hover:bg-gray-600'}
                                            ${isSelected ? `bg-blue-600 text-white font-bold scale-110` : ''}
                                            ${!isSelected && isInRange ? 'text-white' : ''}
                                        `}
                                    >
                                        {day.getDate()}
                                    </button>
                                  )}
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Time Selection */}
                <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-4 flex items-center"><ClockIcon className="mr-2"/>Время аренды</h3>
                    <div className="bg-[#2c2c2e] p-4 rounded-lg">
                        <div className="flex justify-between text-lg font-medium mb-2">
                            <span>{formatTime(timeRange.from)}</span>
                            <span>{formatTime(timeRange.to)}</span>
                        </div>
                        <div className="relative h-2 bg-gray-700 rounded-full">
                            {/* This is a simplified slider. A real app would use a library like noUiSlider for a two-handle range slider. */}
                            <div className="absolute h-2 bg-blue-600 rounded-full" style={{ left: `${(timeRange.from / 24) * 100}%`, right: `${100 - (timeRange.to / 24) * 100}%` }}></div>
                            <input type="range" min="0" max="24" value={timeRange.from} onChange={(e) => setTimeRange(t => ({...t, from: Math.min(Number(e.target.value), t.to -1)}))} className="absolute w-full h-2 opacity-0 cursor-pointer" />
                            <input type="range" min="0" max="24" value={timeRange.to} onChange={(e) => setTimeRange(t => ({...t, to: Math.max(Number(e.target.value), t.from + 1)}))} className="absolute w-full h-2 opacity-0 cursor-pointer" />
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    <button
                        onClick={() => onFind(dateRange, timeRange)}
                        disabled={!dateRange.from || !dateRange.to}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
                    >
                        Найти автомобиль
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DateTimePicker;
