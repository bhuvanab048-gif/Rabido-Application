import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import servicesData from '../data/services.json';

const BookRide = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const pickup = searchParams.get('pickup') || '';
    const destination = searchParams.get('destination') || '';

    // Booking Slot State
    const [bookingType, setBookingType] = useState('now'); // 'now' or 'schedule'
    const [scheduledTime, setScheduledTime] = useState('');

    // Mock distance calculation
    const distance = 10; // km

    const handleBook = (service) => {
        const slot = bookingType === 'now' ? 'Now' : scheduledTime;

        if (bookingType === 'schedule' && !scheduledTime) {
            alert("Please select a time for your ride.");
            return;
        }

        navigate('/booking-summary', {
            state: {
                service,
                pickup,
                destination,
                totalAmount: service.basePrice + (service.pricePerKm * distance),
                distance,
                bookingSlot: slot
            }
        });
    };

    if (!pickup || !destination) {
        return (
            <div className="book-ride-page">
                <p>Invalid booking details. Please start from Home.</p>
                <button onClick={() => navigate('/')} className="btn-primary">Go Home</button>
            </div>
        );
    }

    return (
        <div className="book-ride-page">
            <div className="route-info">
                <h3>Trip Details</h3>
                <p><strong>From:</strong> {pickup}</p>
                <p><strong>To:</strong> {destination}</p>
                <p><strong>Distance:</strong> {distance} km</p>

                <div className="booking-slot-selection">
                    <h4>When do you want to leave?</h4>
                    <div className="slot-options">
                        <label className={`slot-option ${bookingType === 'now' ? 'active' : ''}`}>
                            <input
                                type="radio"
                                name="bookingType"
                                value="now"
                                checked={bookingType === 'now'}
                                onChange={() => setBookingType('now')}
                            />
                            <span>Now</span>
                        </label>
                        <label className={`slot-option ${bookingType === 'schedule' ? 'active' : ''}`}>
                            <input
                                type="radio"
                                name="bookingType"
                                value="schedule"
                                checked={bookingType === 'schedule'}
                                onChange={() => setBookingType('schedule')}
                            />
                            <span>Schedule for Later</span>
                        </label>
                    </div>

                    {bookingType === 'schedule' && (
                        <div className="schedule-input">
                            <input
                                type="datetime-local"
                                value={scheduledTime}
                                onChange={(e) => setScheduledTime(e.target.value)}
                                min={new Date().toISOString().slice(0, 16)}
                            />
                        </div>
                    )}
                </div>
            </div>

            <div className="ride-options">
                <h3>Available Rides</h3>
                {servicesData.map(service => (
                    <div key={service.id} className="ride-card">
                        <img src={service.image} alt={service.name} className="ride-icon" />
                        <div className="ride-details">
                            <h4>{service.name}</h4>
                            <p>{service.description}</p>
                        </div>
                        <div className="ride-price">
                            <span className="amount">₹{service.basePrice + (service.pricePerKm * distance)}</span>
                            <div className="action-buttons">
                                <button
                                    className="btn-secondary-outline"
                                    onClick={() => alert(`Details for ${service.name}: ${service.description}`)}
                                >
                                    View Details
                                </button>
                                <button
                                    className="btn-book"
                                    onClick={() => handleBook(service)}
                                >
                                    Book
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BookRide;
