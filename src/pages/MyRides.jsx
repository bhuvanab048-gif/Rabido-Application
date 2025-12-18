import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const MyRides = () => {
    const [rides, setRides] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const storedRides = JSON.parse(localStorage.getItem('myRides') || '[]');
        const activeRides = storedRides.filter(ride => ride.status !== 'Cancelled');
        setRides(activeRides);
    }, []);

    const handleCancelRide = (rideId) => {
        navigate('/cancel-reason', { state: { bookingId: rideId } });
    };

    return (
        <div className="my-rides-page" style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
            <h2>My Rides</h2>

            {rides.length === 0 ? (
                <div className="no-rides">
                    <p>You haven't booked any rides yet.</p>
                    <Link to="/" className="btn-primary" style={{ display: 'inline-block' }}>Book a Ride</Link>
                </div>
            ) : (
                <div className="rides-list">
                    {rides.map(ride => (
                        <div key={ride.id} className="summary-card" style={{ marginBottom: '20px' }}>
                            <div className="ride-header" style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '10px' }}>
                                <span className="ride-date" style={{ color: '#666', fontSize: '0.9rem' }}>
                                    {new Date(ride.date).toLocaleDateString()} • {new Date(ride.date).toLocaleTimeString()}
                                </span>
                                <span className={`status-badge ${ride.status.toLowerCase()}`} style={{ fontWeight: 'bold', color: ride.status === 'Confirmed' ? 'green' : 'red' }}>
                                    {ride.status}
                                </span>
                            </div>

                            <div className="selected-ride-info">
                                <div className="ride-meta">
                                    <h4>{ride.serviceName}</h4>
                                    <p>Slot: {ride.bookingSlot === 'Now' ? 'Immediate' : new Date(ride.bookingSlot).toLocaleString()}</p>
                                </div>
                                <div className="total-price" style={{ fontSize: '1.2rem' }}>₹{ride.totalAmount}</div>
                            </div>

                            <div className="location-timeline">
                                <div className="point pickup" style={{ marginBottom: '5px' }}>
                                    <span>🟢</span> <p>{ride.pickup}</p>
                                </div>
                                <div className="point drop">
                                    <span>🔴</span> <p>{ride.destination}</p>
                                </div>
                            </div>

                            {ride.status === 'Confirmed' && (
                                <div className="ride-actions" style={{ marginTop: '15px', borderTop: '1px solid #eee', paddingTop: '10px' }}>
                                    <button
                                        className="btn-danger"
                                        style={{ padding: '8px 15px', width: 'auto', fontSize: '0.9rem' }}
                                        onClick={() => handleCancelRide(ride.id)}
                                    >
                                        Cancel Ride
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyRides;
