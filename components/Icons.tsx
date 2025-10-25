import type { IconProps } from '../types';

export const SeatIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 12h- комфорта 2m2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm7-5a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v10a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V7Zm-2 0H8v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V7Z" />
    <path d="M5 18v-5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v5" />
    <path d="M3 12v-2a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2" />
  </svg>
);

export const TransmissionIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0" />
    <path d="M12 14v6" />
    <path d="M10 6h4" />
    <path d="M12 6V4" />
    <path d="M12 2v2" />
    <path d="m15 19-3 3-3-3" />
    <path d="M3.5 8.5 6 6" />
    <path d="m20.5 8.5-2.5-2.5" />
    <path d="M18 12h2.5" />
    <path d="M3.5 12H6" />
  </svg>
);

export const FuelIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 8h1a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" />
    <path d="M3 8h1a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H3v6Z" />
    <path d="M14 12h.01" />
    <path d="M3 15h9" />
  </svg>
);

export const CalendarIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
        <line x1="16" x2="16" y1="2" y2="6"/>
        <line x1="8" x2="8" y1="2" y2="6"/>
        <line x1="3" x2="21" y1="10" y2="10"/>
    </svg>
);

export const ClockIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
    </svg>
);

export const ChevronLeftIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m15 18-6-6 6-6"/>
    </svg>
);

export const ChevronRightIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m9 18 6-6-6-6"/>
    </svg>
);

export const UnlimitedMileageIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
        <path d="m15 15-3-3-3 3"/>
        <path d="m15 9-3 3-3-3"/>
    </svg>
);

export const FullTankIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 22v-6c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v6" />
    <path d="M12 14v- опция .01" />
    <path d="M18 9h-1.5a2.5 2.5 0 0 0-5 0H10" />
    <path d="m11 9-1.5-3h5L13 9" />
  </svg>
);

export const CheckCircleIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

export const CarIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14"/>
    <path d="M18.36 12c.93 0 1.64.83 1.64 1.76v.29c0 .93-.71 1.76-1.64 1.76h-1.36c-.93 0-1.64-.83-1.64-1.76v-.29c0-.93.71-1.76 1.64-1.76h1.36z"/>
    <path d="M5.64 12c-.93 0-1.64.83-1.64 1.76v.29c0 .93.71 1.76 1.64 1.76h1.36c.93 0 1.64-.83 1.64-1.76v-.29c0-.93-.71-1.76-1.64-1.76H5.64z"/>
    <path d="M15 12V7.12c0-1.12-.59-2.15-1.5-2.65l-2.5-1.33c-.94-.5-2.06-.5-3 0l-2.5 1.33c-.91.5-1.5 1.53-1.5 2.65V12"/>
  </svg>
);

export const UserIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);
