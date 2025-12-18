import React from 'react';

const Support = () => {
    return (
        <div className="support-page">
            <h2>Help & Support</h2>

            <div className="faq-section">
                <h3>Frequently Asked Questions</h3>
                <details>
                    <summary>How do I book a ride?</summary>
                    <p>Enter your pickup and drop location on the home page, select a ride, and confirm your booking.</p>
                </details>
                <details>
                    <summary>How can I pay?</summary>
                    <p>You can pay via UPI, Cash, or Wallet after your ride completes.</p>
                </details>
                <details>
                    <summary>Is it safe?</summary>
                    <p>Yes, all our rides are tracked and our captains are verified.</p>
                </details>
            </div>

            <div className="contact-section">
                <h3>Contact Us</h3>
                <p>Email: support@rapido.example.com</p>
                <p>Phone: 1800-RAPIDO-HELP</p>
            </div>
        </div>
    );
};

export default Support;
