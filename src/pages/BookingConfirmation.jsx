import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const BookingConfirmation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [status, setStatus] = useState('Confirmed');
    // Store the booking ID in state so we can pass it to cancel
    const [bookingId, setBookingId] = useState(null);

    const { service, pickup, destination, totalAmount } = location.state || {};

    // Save booking to local storage on mount
    useEffect(() => {
        if (service) {
            const newId = Date.now();
            setBookingId(newId);

            const bookingDetails = {
                id: newId,
                date: new Date().toISOString(),
                serviceName: service.name,
                pickup,
                destination,
                totalAmount,
                bookingSlot: location.state.bookingSlot || 'Now',
                status: 'Confirmed'
            };

            const existingBookings = JSON.parse(localStorage.getItem('myRides') || '[]');
            // Prevent duplicate save on re-render (basic check)
            // Just for this demo, we can assume it saves once or ignore duplication for simplicity,
            // but let's try to be a bit cleaner.
            const isDuplicate = existingBookings.some(b => b.date === bookingDetails.date && b.serviceName === bookingDetails.serviceName);

            if (!isDuplicate) {
                existingBookings.unshift(bookingDetails);
                localStorage.setItem('myRides', JSON.stringify(existingBookings));
            } else {
                // If duplicate, try to find the ID of the existing one to set state
                const existing = existingBookings.find(b => b.date === bookingDetails.date && b.serviceName === bookingDetails.serviceName);
                if (existing) setBookingId(existing.id);
            }
        }
    }, [service, pickup, destination, totalAmount, location.state.bookingSlot]);

    if (!service) {
        return <div>No booking details found.</div>;
    }

    const handleCancelIndex = () => {
        navigate('/cancel-reason', { state: { bookingId } });
    };

    return (
        <div className="confirmation-page">
            <div className="success-banner">
                <h2>Booking {status}!</h2>
                <p>Your ride is on the way.</p>
            </div>

            <div className="booking-details-card">
                <h3>Ride Details</h3>
                <div className="vehicle-info">
                    <h4>{service.name}</h4>
                    <p>Total Amount: ₹{totalAmount}</p>
                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                        Scheduled: {location.state.bookingSlot === 'Now' ? 'Immediate' : new Date(location.state.bookingSlot).toLocaleString()}
                    </p>
                </div>

                <div className="location-timeline">
                    <div className="point pickup">
                        <span>🟢</span>
                        <p>{pickup}</p>
                    </div>
                    <div className="point drop">
                        <span>🔴</span>
                        <p>{destination}</p>
                    </div>
                </div>

                <button className="btn-danger" onClick={handleCancelIndex}>Cancel Booking</button>
            </div>
        </div>
    );
};

export default BookingConfirmation;
