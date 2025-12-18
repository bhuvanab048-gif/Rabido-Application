import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const REASONS = [
    "Changed my mind",
    "Driver is too far",
    "Waiting for too long",
    "Booked by mistake",
    "Found another ride"
];

const CancelReason = () => {
    const [selectedReason, setSelectedReason] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const { bookingId } = location.state || {};

    const handleCancelConfirm = () => {
        if (selectedReason) {
            // Update local storage if bookingId exists
            if (bookingId) {
                const storedRides = JSON.parse(localStorage.getItem('myRides') || '[]');
                const updatedRides = storedRides.map(ride => {
                    if (ride.id === bookingId) {
                        return { ...ride, status: 'Cancelled' };
                    }
                    return ride;
                });
                localStorage.setItem('myRides', JSON.stringify(updatedRides));
            }

            navigate('/cancel-booking');
        } else {
            alert("Please select a reason");
        }
    };

    return (
        <div className="cancel-reason-page">
            <h2>Cancellation Reason</h2>
            <p>Please tell us why you want to cancel the ride.</p>

            <div className="reasons-list">
                {REASONS.map((reason, index) => (
                    <div key={index} className="reason-item">
                        <input
                            type="radio"
                            id={`reason-${index}`}
                            name="cancel-reason"
                            value={reason}
                            onChange={(e) => setSelectedReason(e.target.value)}
                        />
                        <label htmlFor={`reason-${index}`}>{reason}</label>
                    </div>
                ))}
            </div>

            <button
                className="btn-danger confirm-cancel-btn"
                onClick={handleCancelConfirm}
                disabled={!selectedReason}
            >
                Cancel Ride
            </button>

            <button className="btn-secondary-outline back-btn" onClick={() => navigate(-1)}>
                Don't Cancel
            </button>
        </div>
    );
};

export default CancelReason;
