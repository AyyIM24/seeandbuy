import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CheckoutPage = ({ cartItems, user, onClearCart }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: user?.username || '',
        email: '',
        address: '',
        city: '',
        zip: '',
        country: 'India',
        paymentMethod: 'cod', // Default to Cash on Delivery
    });

    const calculateSubtotal = () => {
        return cartItems.reduce((total, item) => {
            // Use the numericPrice if available, otherwise parse the string price
            const price = item.numericPrice || parseFloat(item.price.replace('₹', '').replace(',', ''));
            return total + (price * item.quantity);
        }, 0);
    };
    
    const subtotal = calculateSubtotal();
    const shipping = 0; // Free Shipping
    const total = subtotal + shipping;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (cartItems.length === 0) {
            console.log("Cart is empty. Cannot complete order.");
            return;
        }

        // --- Save the order to localStorage ---
        const orderDetails = {
            orderId: Math.floor(Math.random() * 100000),
            date: new Date().toLocaleDateString(),
            items: cartItems,
            totalAmount: total,
            shippingInfo: formData,
        };

        const username = user?.username || 'guest';
        const storedOrders = JSON.parse(localStorage.getItem(`orders_${username}`)) || [];
        localStorage.setItem(`orders_${username}`, JSON.stringify([...storedOrders, orderDetails]));
        // --- End save order ---

        alert("Order Placed Successfully! Your items will be shipped soon.");
        
        // In a real application, you would clear the cart state here
        // For this example, we'll navigate back to the home page.
        if (onClearCart) {
            onClearCart();
        }
        navigate('/'); 
    };

    if (cartItems.length === 0) {
        return (
            <div>
                <Header user={user} />
                <div id="empty-cart-message">
                    <h1>Your Cart is Empty</h1>
                    <p>Add some items before proceeding to checkout.</p>
                    <button className="normal" onClick={() => navigate('/')}>Go to Shop</button>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div>
            <Header user={user} />
            {/* Main checkout container uses section-p1 and the checkout-container ID */}
            <div className="section-p1" id="checkout-container">
                
                {/* Shipping Details Form (Left Side) */}
                <div id="shipping-details">
                    <h2>Shipping Information</h2>
                    <form onSubmit={handleSubmit} className="checkout-form">
                        <label>
                            Full Name:
                            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="checkout-input" />
                        </label>
                        <label>
                            Email:
                            <input type="email" name="email" value={formData.email} onChange={handleChange} required className="checkout-input" />
                        </label>
                        <label>
                            Address:
                            <input type="text" name="address" value={formData.address} onChange={handleChange} required className="checkout-input" />
                        </label>
                        <div className="form-group-row">
                            <label>
                                City:
                                <input type="text" name="city" value={formData.city} onChange={handleChange} required className="checkout-input" />
                            </label>
                            <label>
                                ZIP/Postal Code:
                                <input type="text" name="zip" value={formData.zip} onChange={handleChange} required className="checkout-input" />
                            </label>
                        </div>
                        
                        <h3>Payment Method</h3>
                        <div className="payment-method-group">
                            <label>
                                <input 
                                    type="radio" 
                                    name="paymentMethod" 
                                    value="cod" 
                                    checked={formData.paymentMethod === 'cod'} 
                                    onChange={handleChange} 
                                /> Cash on Delivery (COD)
                            </label>
                            <label>
                                <input 
                                    type="radio" 
                                    name="paymentMethod" 
                                    value="card" 
                                    checked={formData.paymentMethod === 'card'} 
                                    onChange={handleChange} 
                                /> Credit/Debit Card
                            </label>
                        </div>

                        <button type="submit" className="normal checkout-submit-btn">Place Order - ₹{total.toFixed(2)}</button>
                    </form>
                </div>

                {/* Order Summary (Right Side) */}
                <div id="order-summary">
                    <h2>Order Summary</h2>
                    <div className="summary-items-list">
                        {cartItems.map(item => (
                            <div key={item.id} className="summary-item">
                                <span className="summary-item-name">{item.name} x {item.quantity}</span>
                                <span>₹{(item.numericPrice * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="summary-subtotal">
                        <span>Cart Subtotal:</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-shipping">
                        <span>Shipping:</span>
                        <span>{shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}</span>
                    </div>
                    <div className="summary-total">
                        <span>Order Total:</span>
                        <span className="total-amount">₹{total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default CheckoutPage;