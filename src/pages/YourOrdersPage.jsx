import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import apiService from '../services/apiService'; // Import apiService
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

const YourOrdersPage = ({ user, onLogout, onSearch }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!user) {
            // Redirect to login if not authenticated
            return;
        }
        
        const fetchOrders = async () => {
            try {
                setLoading(true);
                // GET /api/orders
                const response = await apiService.get('/orders');
                // Sort orders by date, newest first
                const sortedOrders = response.data.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
                setOrders(sortedOrders);
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch orders:", err);
                setError("Could not load your order history.");
                setLoading(false);
            }
        };

        fetchOrders();
    }, [user]); // Re-fetch if user changes

    const formatPrice = (price) => {
        return `₹${Number(price).toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;
    };
    
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };
    
    if (loading) {
         return (
            <div>
                <Header user={user} onLogout={onLogout} onSearch={onSearch} />
                <div style={{ textAlign: 'center', padding: '100px', fontSize: '24px', minHeight: '60vh' }}>
                    <FontAwesomeIcon icon={faSpinner} spin size="2x" />
                    <p>Loading Your Orders...</p>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div>
            {/* --- NEW: Injected CSS for this component --- */}
            <style>{`
                .orders-container {
                    max-width: 900px;
                    margin: 0 auto;
                }
                .orders-container h1 {
                    font-size: 32px;
                    font-weight: 700;
                    margin-bottom: 20px;
                    text-align: center;
                }
                .empty-state {
                    text-align: center;
                    padding: 50px;
                    background: #f9f9f9;
                    border-radius: 8px;
                }
                .empty-state p {
                    font-size: 18px;
                    margin-bottom: 20px;
                }
                
                .orders-list {
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }
                .order-item-card {
                    background: #fff;
                    border: 1px solid #e1e1e1;
                    border-radius: 8px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.05);
                    overflow: hidden;
                }
                .order-header {
                    display: flex;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    background: #f9f9f9;
                    padding: 15px 20px;
                    border-bottom: 1px solid #e1e1e1;
                    font-size: 14px;
                    color: #555;
                }
                .order-header div {
                    display: flex;
                    flex-direction: column;
                }
                .order-header-label {
                    text-transform: uppercase;
                    font-size: 12px;
                    font-weight: 600;
                    margin-bottom: 4px;
                }
                .order-main-content {
                    display: flex;
                    flex-direction: column;
                    padding: 20px;
                }
                .order-status-section {
                    margin-bottom: 20px;
                    padding-bottom: 20px;
                    border-bottom: 1px dashed #ccc;
                }
                .order-status {
                    font-size: 18px;
                    font-weight: 700;
                    padding: 5px 10px;
                    border-radius: 5px;
                    display: inline-block;
                }
                .order-status.status-pending {
                    background-color: #fff8e1;
                    color: #f59e0b;
                }
                .order-status.status-shipped {
                    background-color: #e0f2fe;
                    color: #0ea5e9;
                }
                .order-status.status-delivered {
                    background-color: #dcfce7;
                    color: #22c55e;
                }
                .order-status.status-cancelled {
                    background-color: #fee2e2;
                    color: #ef4444;
                }

                .order-status-section h5 {
                    font-size: 16px;
                    font-weight: 600;
                    margin-top: 20px;
                    margin-bottom: 5px;
                }
                .order-status-section p {
                    font-size: 14px;
                    color: #555;
                    margin: 0;
                    line-height: 1.4;
                }
                
                .order-details {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                }
                .order-product {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .product-info {
                    flex: 1;
                }
                .product-name-link {
                    font-size: 16px;
                    font-weight: 600;
                    color: #088178;
                    text-decoration: none;
                }
                .product-name-link:hover {
                    text-decoration: underline;
                }
                .product-info p {
                    font-size: 14px;
                    color: #777;
                    margin: 3px 0;
                }
                .product-item-total {
                    font-size: 16px;
                    font-weight: 600;
                    min-width: 80px;
                    text-align: right;
                }
            `}</style>
            
            <Header user={user} onLogout={onLogout} onSearch={onSearch} />
            <section id="your-orders" className="section-p1">
                <div className="orders-container">
                    <h1>Your Orders</h1>
                    {error && <p style={{color: 'red', textAlign: 'center'}}>{error}</p>}
                    
                    {orders.length === 0 && !loading ? (
                        <div className="empty-state">
                            <p>You have not placed any orders yet.</p>
                            <Link to="/" className="normal">Start Shopping</Link>
                        </div>
                    ) : (
                        <div className="orders-list">
                            {orders.map((order) => (
                                <div key={order.id} className="order-item-card">
                                    <div className="order-header">
                                        <div>
                                            <span className="order-header-label">Order Placed</span>
                                            <span>{formatDate(order.orderDate)}</span>
                                        </div>
                                         <div>
                                            <span className="order-header-label">Total</span>
                                            <span>{formatPrice(order.totalAmount)}</span>
                                        </div>
                                        <div style={{textAlign: 'right'}}>
                                            <span className="order-header-label">Order #</span>
                                            <span>{order.id}</span>
                                        </div>
                                    </div>

                                    <div className="order-main-content">
                                        <div className="order-status-section">
                                            <span className={`order-status status-${order.status.toLowerCase()}`}>
                                                {order.status}
                                            </span>
                                            <h5 style={{marginTop: '20px'}}>Shipping Address:</h5>
                                            <p>{order.shippingAddress.recipientName}</p>
                                            <p>{order.shippingAddress.streetAddress}, {order.shippingAddress.city}</p>
                                        </div>

                                        <div className="order-details">
                                            {order.orderItems.map((item) => (
                                                <div key={item.productId} className="order-product">
                                                    <div className="product-info">
                                                        {/* The image is missing from the DTO, so we'll link the name */}
                                                        <Link to={`/product/${item.productId}`} className="product-name-link">
                                                            {item.productName}
                                                        </Link>
                                                        <p>Qty: {item.quantity}</p>
                                                        <p>Price: {formatPrice(item.pricePerUnit)}</p>
                                                    </div>
                                                    <div className="product-item-total">
                                                        {formatPrice(item.pricePerUnit * item.quantity)}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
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

