import React from 'react';

const Account = () => {
    return (
        <div className="account-page">
            <div className="profile-header">
                <div className="avatar">👤</div>
                <div className="user-info">
                    <h3>Guest User</h3>
                    <p>+91 98765 43210</p>
                </div>
            </div>

            <div className="account-menu">
                <div className="menu-item">My Rides</div>
                <div className="menu-item">Payments</div>
                <div className="menu-item">Safety & Responsibility</div>
                <div className="menu-item">Settings</div>
                <div className="menu-item logout">Log Out</div>
            </div>
        </div>
    );
};

export default Account;
