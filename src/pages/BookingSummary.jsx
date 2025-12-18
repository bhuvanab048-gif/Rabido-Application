import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const BookingSummary = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { service, pickup, destination, totalAmount, distance, bookingSlot } = location.state || {};

    if (!service) {
        return (
            <div className="booking-summary-page">
                <p>No booking details found.</p>
                <button onClick={() => navigate('/')} className="btn-primary">Go Home</button>
            </div>
        );
    }

    const handleConfirm = () => {
        navigate('/booking-confirmation', {
            state: { service, pickup, destination, totalAmount, bookingSlot }
        });
    };

    return (
        <div className="booking-summary-page">
            <h2>Review Your Booking</h2>

            <div className="summary-card">
                <div className="route-summary">
                    <div className="point">
                        <strong>Pickup:</strong> {pickup}
                    </div>
                    <div className="point">
                        <strong>Drop:</strong> {destination}
                    </div>
                    <p className="distance-info">Total Distance: {distance} km</p>
                    <div className="slot-info" style={{ marginTop: '10px', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                        Time: {bookingSlot === 'Now' ? 'Leaving Now' : new Date(bookingSlot).toLocaleString()}
                    </div>
                </div>

                <div className="selected-ride-info">
                    <img src={service.image} alt={service.name} className="summary-ride-icon" />
                    <div className="ride-meta">
                        <h3>{service.name}</h3>
                        <p>{service.description}</p>
                    </div>
                    <div className="total-price">₹{totalAmount}</div>
                </div>

                <div className="payment-method">
                    <p>Payment Method: <strong>Cash</strong></p>
                </div>

                <button className="btn-primary confirm-btn" onClick={handleConfirm}>
                    Confirm Booking
                </button>
            </div>
        </div>
    );
};

export default BookingSummary;
