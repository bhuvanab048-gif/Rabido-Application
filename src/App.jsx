import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import BookRide from './pages/BookRide';
import BookingConfirmation from './pages/BookingConfirmation';
import CancelBooking from './pages/CancelBooking';

import Services from './pages/Services';
import Support from './pages/Support';
import Account from './pages/Account';
import BookingSummary from './pages/BookingSummary';
import CancelReason from './pages/CancelReason';
import MyRides from './pages/MyRides';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/book-ride" element={<BookRide />} />
          <Route path="/booking-confirmation" element={<BookingConfirmation />} />
          <Route path="/cancel-booking" element={<CancelBooking />} />
          {/* Add basic placeholders for other links to avoid 404s if clicked */}
          <Route path="/services" element={<Services />} />
          <Route path="/support" element={<Support />} />
          <Route path="/account" element={<Account />} />
          <Route path="/my-rides" element={<MyRides />} />
          <Route path="/booking-summary" element={<BookingSummary />} />
          <Route path="/cancel-reason" element={<CancelReason />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
