// src/components/Notification.jsx
import React from 'react';

const Notification = ({ message, isVisible }) => {
    if (!isVisible) return null;

    const notificationStyle = {
        position: 'fixed',
        top: '20px',
        right: '20px',
        backgroundColor: '#4CAF50',
        color: 'white',
        padding: '16px',
        borderRadius: '5px',
        zIndex: '1000',
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
        animation: 'fadeInOut 4s forwards'
    };

    const keyframes = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translateY(-20px); }
            10% { opacity: 1; transform: translateY(0); }
            90% { opacity: 1; transform: translateY(0); }
            100% { opacity: 0; transform: translateY(-20px); }
        }
    `;

    return (
        <>
            <style>{keyframes}</style>
            <div style={notificationStyle}>
                {message}
            </div>
        </>
    );
};

export default Notification;