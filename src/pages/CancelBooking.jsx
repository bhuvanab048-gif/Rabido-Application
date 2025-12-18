import React from 'react';
import { Link } from 'react-router-dom';

const CancelBooking = () => {
    return (
        <div className="cancel-page">
            <div className="cancel-message">
                <h2>Booking Cancelled</h2>
                <p>Your ride has been cancelled successfully.</p>
                <Link to="/" className="btn-primary">Go to Home</Link>
            </div>
        </div>
    );
};

export default CancelBooking;
