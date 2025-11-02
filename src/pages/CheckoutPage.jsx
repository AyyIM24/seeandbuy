import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
// --- NEW: Import API services ---
import apiService from '../services/apiService'; 
import { getCart } from '../services/cartService'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCreditCard, faMoneyBillWave, faQrcode, faSpinner } from '@fortawesome/free-solid-svg-icons';

// --- UPDATED: Props from App.js ---
const CheckoutPage = ({ user, onLogout, onSearch }) => {
    const navigate = useNavigate();

    // --- NEW: State for data from backend ---
    const [cart, setCart] = useState(null);
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isPlacingOrder, setIsPlacingOrder] = useState(false); // For loading spinner

    // --- NEW: State for the form ---
    const [selectedAddressId, setSelectedAddressId] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('cod'); // Default to 'cod'
    
    // --- NEW: State for "Add New Address" form ---
    const [showNewAddressForm, setShowNewAddressForm] = useState(false);
    const [newAddress, setNewAddress] = useState({
        recipientName: user?.name || '', // Pre-fill name
        streetAddress: '',
        city: ''
    });
    
    // --- NEW: State for user details ---
    const [email, setEmail] = useState(user?.email || '');


    // --- NEW: Effect to load cart and addresses ---
    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        
        const loadCheckoutData = async () => {
            try {
                setLoading(true);
                setError('');
                
                const [cartResponse, addressesResponse] = await Promise.all([
                    getCart(), // GET /api/cart
                    apiService.get('/addresses') // GET /api/addresses
                ]);
                
                setCart(cartResponse.data);
                setAddresses(addressesResponse.data);
                
                if (addressesResponse.data.length > 0) {
                    setSelectedAddressId(addressesResponse.data[0].id);
                } else {
                    setShowNewAddressForm(true); // Force show form if no addresses exist
                }
                
                setLoading(false);
            } catch (err) {
                console.error("Failed to load checkout data:", err);
                setError("Failed to load cart or addresses. Please try again.");
                setLoading(false);
            }
        };

        loadCheckoutData();
    }, [user, navigate]);

    // --- NEW: Handler for "Add New Address" form fields ---
    const handleNewAddressChange = (e) => {
        const { name, value } = e.target;
        setNewAddress(prev => ({ ...prev, [name]: value }));
    };

    // --- NEW: Handler for submitting the NEW ADDRESS ---
    const handleAddNewAddress = async (e) => {
        e.preventDefault();
        try {
            // POST /api/addresses
            const response = await apiService.post('/addresses', newAddress);
            const addedAddress = response.data;
            
            // Add new address to list and select it
            setAddresses(prev => [...prev, addedAddress]);
            setSelectedAddressId(addedAddress.id);
            
            // Clear form and hide it
            setNewAddress({ recipientName: user?.name || '', streetAddress: '', city: '' });
            setShowNewAddressForm(false);
            setError(''); // Clear any previous errors
        } catch (err) {
            console.error("Failed to add address:", err);
            setError(err.response?.data?.message || "Could not save new address.");
        }
    };

    // --- UPDATED: Handler for PLACING THE ORDER ---
    const handleSubmitOrder = async (e) => {
        e.preventDefault();
        
        if (paymentMethod !== 'cod') {
            alert("This payment method is not available yet. Please select Cash on Delivery.");
            return;
        }
        if (!selectedAddressId) {
            alert("Please select or add a shipping address.");
            return;
        }
        if (!cart || cart.items.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        setIsPlacingOrder(true); // Show loading spinner on button
        setError('');

        try {
            const orderRequest = { addressId: selectedAddressId };
            // POST /api/orders/place
            await apiService.post('/orders/place', orderRequest); 
            
            alert("Order Placed Successfully! Thank you for shopping with us.");
            setIsPlacingOrder(false);
            navigate('/your-orders'); // Navigate to "Your Orders" page

        } catch (err) {
            console.error("Failed to place order:", err);
            setError(err.response?.data?.message || "Failed to place order. Please try again.");
            setIsPlacingOrder(false);
        }
    };

    // --- RENDER STATES ---
    if (loading) {
        return (
            <div>
                <Header user={user} onLogout={onLogout} onSearch={onSearch} />
                <div style={{ textAlign: 'center', padding: '100px', fontSize: '24px', minHeight: '60vh' }}>
                    <FontAwesomeIcon icon={faSpinner} spin size="2x" />
                    <p>Loading Checkout...</p>
                </div>
                <Footer />
            </div>
        );
    }

    if (!cart || cart.items.length === 0) {
        return (
            <div>
                <Header user={user} onLogout={onLogout} onSearch={onSearch} />
                <div id="empty-cart-message" style={{textAlign: 'center', padding: '50px', minHeight: '60vh'}}>
                    <h1>Your Cart is Empty</h1>
                    <p>Add some items before proceeding to checkout.</p>
                    <button className="normal" onClick={() => navigate('/')}>Go to Shop</button>
                </div>
                <Footer />
            </div>
        );
    }
    
    // --- Helper to render payment tabs ---
    const PaymentTab = ({ method, icon, label }) => (
        <label className={`payment-tab ${paymentMethod === method ? 'active' : ''}`}>
            <input 
                type="radio" 
                name="paymentMethod" 
                value={method} 
                checked={paymentMethod === method} 
                onChange={(e) => setPaymentMethod(e.target.value)} 
            />
            <FontAwesomeIcon icon={icon} />
            <span>{label}</span>
        </label>
    );

    // --- MAIN RENDER (Using Your Original Structure + New Tabs) ---
    return (
        <div>
            {/* --- NEW: Injected CSS for this component --- */}
            <style>{`
                /* --- Main Checkout Layout --- */
                #checkout-container {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: space-between;
                    gap: 30px;
                }
                #shipping-details {
                    flex: 2; /* Takes 2/3 of the space */
                    min-width: 300px;
                }
                #order-summary {
                    flex: 1; /* Takes 1/3 of the space */
                    min-width: 280px;
                    background-color: #f9f9f9;
                    border: 1px solid #e1e1e1;
                    border-radius: 8px;
                    padding: 20px;
                    height: fit-content; /* Makes it stick to its content */
                    position: sticky;
                    top: 140px; /* Adjust based on your header height */
                }

                /* --- Form Inputs (from your file) --- */
                .checkout-form h2 {
                    font-size: 24px;
                    font-weight: 600;
                    margin-bottom: 20px;
                }
                .checkout-form h3 {
                    font-size: 20px;
                    font-weight: 600;
                    margin-bottom: 15px;
                    padding-bottom: 5px;
                    border-bottom: 1px solid #e1e1e1;
                }
                .checkout-input {
                    width: 100%;
                    padding: 12px 15px;
                    margin-bottom: 15px;
                    border: 1px solid #ccc;
                    border-radius: 5px;
                    font-size: 15px;
                }
                .form-group-row {
                    display: flex;
                    gap: 15px;
                }
                .form-group-row > * {
                    flex: 1;
                }
                .checkout-form label {
                    font-size: 14px;
                    font-weight: 600;
                    margin-bottom: 5px;
                    display: block;
                }

                /* --- Address Selection --- */
                .address-option {
                    display: flex;
                    align-items: flex-start;
                    padding: 15px;
                    border: 1px solid #e1e1e1;
                    border-radius: 8px;
                    margin-bottom: 10px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .address-option input[type="radio"] {
                    margin-top: 5px;
                    margin-right: 15px;
                    width: 18px;
                    height: 18px;
                }
                .address-option div {
                    flex: 1;
                }
                .address-option strong {
                    font-size: 16px;
                    color: #333;
                }
                .address-option p {
                    font-size: 14px;
                    color: #666;
                    margin: 5px 0 0 0;
                }
                .address-option:has(input:checked) {
                    border-color: #088178;
                    background-color: #f0fafa;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.05);
                }

                /* --- Add New Address Button & Form --- */
                .normal-alt {
                    background-color: #f0f0f0;
                    color: #333;
                    border: 1px solid #ccc;
                    padding: 10px 15px;
                    font-size: 14px;
                    font-weight: 600;
                    cursor: pointer;
                    border-radius: 5px;
                    transition: all 0.2s ease;
                    margin-top: 10px;
                }
                .normal-alt:hover {
                    background-color: #e1e1e1;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                }

                .new-address-form {
                    margin-top: 20px;
                    padding: 20px;
                    border: 1px dashed #ccc;
                    border-radius: 8px;
                }
                .new-address-form h4 {
                    font-size: 18px;
                    margin-bottom: 15px;
                }

                /* --- "Sexy" Payment Tabs --- */
                .payment-method-tabs {
                    display: flex;
                    border-radius: 8px;
                    overflow: hidden;
                    border: 1px solid #ccc;
                }
                .payment-tab {
                    flex: 1;
                    padding: 15px;
                    text-align: center;
                    background-color: #f8f8f8;
                    color: #666;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    border-left: 1px solid #e1e1e1;
                }
                .payment-tab:first-child {
                    border-left: none;
                }
                .payment-tab:hover {
                    background-color: #f0f0f0;
                }
                .payment-tab.active {
                    background-color: white;
                    color: #088178;
                    font-weight: 700;
                    box-shadow: 0 -2px 5px rgba(0,0,0,0.05) inset;
                }
                .payment-tab input[type="radio"] {
                    display: none; /* Hide the actual radio button */
                }
                .payment-tab svg {
                    margin-right: 8px;
                }

                .payment-details {
                    padding: 20px;
                    background-color: #fdfdfd;
                    border: 1px solid #e1e1e1;
                    border-top: none;
                    border-radius: 0 0 8px 8px;
                    margin-bottom: 20px;
                }
                .payment-disabled {
                    color: #999;
                }
                .payment-disabled input {
                    background-color: #f0f0f0;
                    cursor: not-allowed;
                }

                /* --- Checkout Submit Button --- */
                .checkout-submit-btn {
                    width: 100%;
                    padding: 15px;
                    font-size: 18px;
                    margin-top: 10px;
                }
                .checkout-submit-btn:disabled {
                    background-color: #999;
                    cursor: not-allowed;
                }
                .checkout-submit-btn:disabled:hover {
                    background-color: #999;
                    box-shadow: none;
                }
                .checkout-error {
                    color: red;
                    background: #fff0f0;
                    border: 1px solid red;
                    padding: 15px;
                    border-radius: 5px;
                    margin-bottom: 15px;
                    text-align: center;
                }

                /* --- Order Summary Box (Your Styles) --- */
                #order-summary h2 {
                    font-size: 22px;
                    font-weight: 600;
                    margin-bottom: 20px;
                    padding-bottom: 10px;
                    border-bottom: 1px solid #e1e1e1;
                }
                .summary-items-list {
                    max-height: 300px;
                    overflow-y: auto;
                    padding-right: 10px; /* For scrollbar */
                }
                /* Your original summary-item styles */
                .summary-item {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 15px;
                    font-size: 14px;
                }
                .summary-item-img {
                    width: 60px;
                    height: 60px;
                    object-fit: cover;
                    border-radius: 5px;
                    border: 1px solid #e1e1e1;
                    margin-right: 15px;
                }
                .summary-item div {
                    flex: 1;
                }
                .summary-item-name {
                    display: block;
                    font-weight: 600;
                    color: #333;
                }
                .summary-item-qty {
                    font-size: 13px;
                    color: #777;
                }
                .summary-item > span {
                    font-weight: 600;
                    text-align: right;
                }
                
                .summary-subtotal,
                .summary-shipping,
                .summary-total {
                    display: flex;
                    justify-content: space-between;
                    font-size: 16px;
                    padding: 15px 0;
                    border-bottom: 1px solid #e1e1e1;
                }
                .summary-total {
                    font-size: 20px;
                    font-weight: 700;
                    border-bottom: none;
                }
                .summary-total .total-amount {
                    color: #088178;
                }
            `}</style>
            
            <Header user={user} onLogout={onLogout} onSearch={onSearch} />
            
            <div className="section-p1" id="checkout-container">
                
                <div id="shipping-details">
                    <form onSubmit={handleSubmitOrder} className="checkout-form">
                        <h2>Shipping & Payment</h2>
                        {error && <p className="checkout-error">{error}</p>}
                        
                        <h3>1. Select a Shipping Address</h3>
                        {addresses.map(addr => (
                            <label key={addr.id} className="address-option">
                                <input 
                                    type="radio" 
                                    name="selectedAddressId" 
                                    value={addr.id} 
                                    checked={selectedAddressId === addr.id}
                                    onChange={(e) => setSelectedAddressId(Number(e.target.value))}
                                />
                                <div>
                                    <strong>{addr.recipientName}</strong>
                                    <p>{addr.streetAddress}, {addr.city}</p>
                                </div>
                            </label>
                        ))}
                        
                        <button type="button" className="normal-alt" onClick={() => setShowNewAddressForm(!showNewAddressForm)}>
                            {showNewAddressForm ? 'Cancel' : '+ Add New Address'}
                        </button>

                        {showNewAddressForm && (
                            <div className="new-address-form">
                                <h4>Add New Address</h4>
                                <label>Full Name:</label>
                                <input type="text" name="recipientName" value={newAddress.recipientName} onChange={handleNewAddressChange} required className="checkout-input" />
                                <label>Email:</label>
                                <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="checkout-input" />
                                <label>Street Address:</label>
                                <input type="text" name="streetAddress" value={newAddress.streetAddress} onChange={handleNewAddressChange} required className="checkout-input" />
                                <label>City:</label>
                                <input type="text" name="city" value={newAddress.city} onChange={handleNewAddressChange} required className="checkout-input" />
                                <button type="button" className="normal" onClick={handleAddNewAddress}>Save Address</button>
                            </div>
                        )}
                        
                        <h3 style={{marginTop: '30px'}}>2. Payment Method</h3>
                        {/* --- THIS IS THE NEW PAYMENT TAB UI --- */}
                        <div className="payment-method-tabs">
                            <PaymentTab method="cod" icon={faMoneyBillWave} label="Cash on Delivery" />
                            <PaymentTab method="card" icon={faCreditCard} label="Credit/Debit Card" />
                            <PaymentTab method="upi" icon={faQrcode} label="UPI / QR Code" />
                        </div>

                        <div className="payment-details">
                            {paymentMethod === 'cod' && (
                                <div className="payment-cod">
                                    <p>You will pay in cash upon delivery.</p>
                                </div>
                            )}
                            {paymentMethod === 'card' && (
                                <div className="payment-disabled">
                                    <p>Card payment is not yet available. Please select Cash on Delivery.</p>
                                    <input type="text" placeholder="1234 5678 9101 1121" disabled className="checkout-input" />
                                    <div className="form-group-row">
                                        <input type="text" placeholder="MM/YY" disabled className="checkout-input" />
                                        <input type="text" placeholder="CVC" disabled className="checkout-input" />
                                    </div>
                                </div>
                            )}
                            {paymentMethod === 'upi' && (
                                <div className="payment-disabled">
                                    <p>UPI payment is not yet available. Please select Cash on Delivery.</p>
                                    <input type="text" placeholder="yourname@upi" disabled className="checkout-input" />
                                </div>
                            )}
                        </div>

                        <button type="submit" className="normal checkout-submit-btn" disabled={paymentMethod !== 'cod' || isPlacingOrder}>
                             {isPlacingOrder ? (
                                <><FontAwesomeIcon icon={faSpinner} spin /> Placing Order...</>
                             ) : (
                                paymentMethod === 'cod' ? `Place Order - ₹${cart.finalTotal.toFixed(2)}` : 'Payment Method Not Available'
                             )}
                        </button>
                    </form>
                </div>

                {/* Order Summary (Right Side) */}
                <div id="order-summary">
                    <h2>Order Summary</h2>
                    <div className="summary-items-list">
                        {cart.items.map(item => (
                            <div key={item.product.id} className="summary-item">
                                <img src={item.product.imageUrl} alt={item.product.name} className="summary-item-img" />
                                <div>
                                    <span className="summary-item-name">{item.product.name}</span>
                                    <span className="summary-item-qty">Qty: {item.quantity}</span>
                                </div>
                                <span>₹{item.itemTotal.toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="summary-subtotal">
                        <span>Subtotal:</span>
                        <span>₹{cart.subtotal.toFixed(2)}</span>
                    </div>
                     <div className="summary-shipping">
                        <span>Discount:</span>
                        <span style={{color: 'green'}}>- ₹{cart.discountAmount.toFixed(2)}</span>
                    </div>
                    <div className="summary-shipping">
                        <span>Shipping:</span>
                        <span>Free</span>
                    </div>
                    <div className="summary-total">
                        <span>Order Total:</span>
                        <span className="total-amount">₹{cart.finalTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default CheckoutPage;

