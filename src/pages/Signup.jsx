import React from 'react';

const Signup = () => {
    return (
        <div className="auth-page">
            <h2>Create Account</h2>
            <form>
                <div className="input-group">
                    <label>Name</label>
                    <input type="text" placeholder="Enter your name" />
                </div>
                <div className="input-group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="Enter phone number" />
                </div>
                <button className="btn-primary">Sign Up</button>
            </form>
        </div>
    );
};

export default Signup;
