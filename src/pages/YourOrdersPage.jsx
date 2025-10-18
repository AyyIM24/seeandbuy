import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const YourOrdersPage = ({ user }) => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        if (user && user.username) {
            // Retrieve orders from localStorage based on the logged-in user
            const storedOrders = JSON.parse(localStorage.getItem(`orders_${user.username}`)) || [];
            setOrders(storedOrders);
        }
    }, [user]);

    const formatPrice = (price) => {
        return `₹${Number(price).toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;
    };

    return (
        <div>
            <Header user={user} />
            <section id="your-orders" className="section-p1">
                <div className="orders-container">
                    <h1>Your Orders</h1>
                    {orders.length === 0 ? (
                        <div className="empty-state">
                            <p>You have not placed any orders yet.</p>
                            <Link to="/" className="normal">Start Shopping</Link>
                        </div>
                    ) : (
                        <div className="orders-list">
                            {orders.map((order, index) => (
                                <div key={index} className="order-item-card">
                                    <div className="order-header">
                                        <h4>Order #{order.orderId}</h4>
                                        <span>Placed on: {order.date}</span>
                                    </div>
                                    <div className="order-details">
                                        {order.items.map((item, itemIndex) => (
                                            <div key={itemIndex} className="order-product">
                                                <img src={item.image} alt={item.name} />
                                                <div className="product-info">
                                                    <h5>{item.name}</h5>
                                                    <p>Quantity: {item.quantity}</p>
                                                    <p>Price: {formatPrice(item.numericPrice)}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="order-total">
                                        <strong>Order Total: {formatPrice(order.totalAmount)}</strong>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default YourOrdersPage;