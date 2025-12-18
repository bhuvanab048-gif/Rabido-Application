import React from 'react';

const Login = () => {
    return (
        <div className="auth-page">
            <h2>Login to Rapido</h2>
            <form>
                <div className="input-group">
                    <label>Email ID</label>
                    <input type="email" placeholder="Enter email id" />
                </div>
                <div className="input-group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="Enter phone number" />
                </div>
                <button className="btn-primary">Login</button>
            </form>
        </div>
    );
};

export default Login;
