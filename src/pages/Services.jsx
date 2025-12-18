import React from 'react';
import servicesData from '../data/services.json';

const Services = () => {
    return (
        <div className="services-page">
            <h2>Our Services</h2>
            <p>Choose the ride that fits your needs.</p>

            <div className="services-grid">
                {servicesData.map(service => (
                    <div key={service.id} className="service-card">
                        <img src={service.image} alt={service.name} className="service-icon" />
                        <div className="service-info">
                            <h3>{service.name}</h3>
                            <p>{service.description}</p>
                            <p className="price-info">Starts at ₹{service.basePrice}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Services;
