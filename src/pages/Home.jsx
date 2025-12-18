import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LOCATIONS = [
  "Adyar",
  "Alandur",
  "Ambattur",
  "Anna Nagar",
  "Avadi",
  "Besant Nagar",
  "Chepauk",
  "Chrompet",
  "Egmore",
  "Ekkaduthangal",
  "George Town",
  "Goverment Estate",
  "Guindy",
  "Guduvancheri",
  "IIT Madras",
  "Karapakkam",
  "K.K. Nagar",
  "Kolathur",
  "Kilambakkam",
  "Koyambedu",
  "Medavakkam",
  "Madipakkam",
  "Manali",
  "Mandaveli",
  "MGR Nagar",
  "Palavakkam",
  "Pallavaram",
  "Park Town",
  "Pallikaranai",
  "Perambur",
  "Perungudi",
  "Red Hills",
  "Royapuram",
  "Saidapet",
  "Tambaram",
  "T-Nagar",
  "Tharamani",
  "Thiruvanmiyur",
  "Thiruvallikeni",
  "Vandalur",
  "Vadapalani",
  "Velachery",
];

const Home = () => {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (pickup && destination) {
      navigate(
        `/book-ride?pickup=${encodeURIComponent(
          pickup
        )}&destination=${encodeURIComponent(destination)}`
      );
    } else {
      alert("Please enter both pickup and destination");
    }
  };

  return (
    <div className="home-container">
      <section className="hero-split">
        <div className="hero-content">
          <h1 className="hero-title">Rapido Bike Taxi & Auto</h1>
          <p className="hero-subtitle">
            India's largest bike taxi service. Beat the traffic, reach on time.
          </p>

          <div className="booking-widget">
            <h3>Request a Ride</h3>
            <form onSubmit={handleSearch}>
              <div className="input-group">
                <label>Pickup Location</label>
                <input
                  type="text"
                  list="locations"
                  placeholder="Enter pickup location"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label>Drop Location</label>
                <input
                  type="text"
                  list="locations"
                  placeholder="Enter destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
              <datalist id="locations">
                {LOCATIONS.map((loc, index) => (
                  <option key={index} value={loc} />
                ))}
              </datalist>
              <button type="submit" className="btn-primary search-btn">
                Book Now
              </button>
            </form>
          </div>
        </div>
        <div className="hero-image">
          {/* Placeholder for a hero image */}
          <div className="image-placeholder">
            <span style={{ fontSize: "5rem" }}>🛵</span>
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2>Why Rapido?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="icon">🛡️</div>
            <h3>Safe Rides</h3>
            <p>Insured rides with verified captains.</p>
          </div>
          <div className="feature-card">
            <div className="icon">⚡</div>
            <h3>Fastest</h3>
            <p>Beat the traffic with our bikes.</p>
          </div>
          <div className="feature-card">
            <div className="icon">💰</div>
            <h3>Affordable</h3>
            <p>Rides starting at just ₹20.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
