import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const YourAccountPage = ({ user, onLogout }) => {
    const navigate = useNavigate();

    // In a real app, this would fetch data from a server.
    // For this example, we'll get the user name from the prop.
    const username = user?.username || 'Guest';

    const handleLogout = () => {
        onLogout();
        navigate('/');
    };

    return (
        <div>
            <Header user={user} onLogout={onLogout} />
            <section id="your-account" className="section-p1">
                <div className="account-container">
                    <h1>Hello, {username}!</h1>
                    <p>Welcome to your account dashboard. Here you can manage your personal details, view your order history, and more.</p>
                    
                    <div className="account-links">
                        <Link to="/your-orders" className="normal account-btn">
                            View Your Orders
                        </Link>
                        <Link to="/cart" className="normal account-btn">
                            View Your Cart
                        </Link>
                        <Link to="/customer-service" className="normal account-btn">
                            Customer Service
                        </Link>
                        <button className="normal account-btn logout-btn" onClick={handleLogout}>
                            Sign Out
                        </button>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default YourAccountPage;