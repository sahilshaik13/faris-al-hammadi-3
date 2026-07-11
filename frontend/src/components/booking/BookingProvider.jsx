import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import CalBookingModal from '@/components/booking/CalBookingModal';

const BookingContext = createContext(null);

export const BookingProvider = ({ children }) => {
    const [open, setOpen] = useState(false);

    const openBooking = useCallback(() => setOpen(true), []);
    const closeBooking = useCallback(() => setOpen(false), []);
    const value = useMemo(() => ({ openBooking, closeBooking }), [closeBooking, openBooking]);

    return (
        <BookingContext.Provider value={value}>
            {children}
            <CalBookingModal open={open} onOpenChange={setOpen} />
        </BookingContext.Provider>
    );
};

export const useBooking = () => {
    const context = useContext(BookingContext);
    if (!context) throw new Error('useBooking must be used inside BookingProvider');
    return context;
};

export default BookingProvider;
