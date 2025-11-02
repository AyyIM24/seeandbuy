import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// We'll use faTrash as it's more common, but kept your faTimesCircle logic as a comment
import { faTrash, faSpinner } from '@fortawesome/free-solid-svg-icons'; 

// --- IMPORT THE CART SERVICES ---
import { getCart, updateQuantity, removeFromCart, applyCoupon, removeCoupon } from '../services/cartService';

// --- This component now fetches its own data ---
const CartPage = ({ user, onLogout, onSearch }) => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [couponCode, setCouponCode] = useState(""); // State for the coupon input
    const navigate = useNavigate();

    // Fetch cart data from the backend when the page loads
    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        const fetchCart = async () => {
            try {
                setLoading(true);
                const response = await getCart(); // GET /api/cart
                setCart(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch cart:", err);
                setError("Failed to load your cart. Please try again.");
                setLoading(false);
            }
        };
        fetchCart();
    }, [user, navigate]);

    // --- API Handler Functions ---

    const handleUpdateQuantity = async (productId, newQuantity) => {
        const quantity = Math.max(1, parseInt(newQuantity) || 1);
        
        try {
            const response = await updateQuantity(productId, quantity); // PUT /api/cart/update
            setCart(response.data); // Update state with confirmed cart
        } catch (err) {
            console.error("Failed to update quantity:", err);
            alert("Failed to update cart item.");
        }
    };

    const handleRemoveItem = async (productId) => {
        if (!window.confirm("Are you sure you want to remove this item?")) {
            return;
        }

        try {
            const response = await removeFromCart(productId); // DELETE /api/cart/remove
            setCart(response.data); // Update state with new cart
        } catch (err) {
            console.error("Failed to remove item:", err);
            alert("Failed to remove cart item.");
        }
    };

    const handleApplyCoupon = async (e) => {
        e.preventDefault();
        if (!couponCode) return;
        
        try {
            const response = await applyCoupon(couponCode); // POST /api/cart/apply-coupon
            setCart(response.data);
            setCouponCode(""); // Clear input on success
            alert("Coupon applied!");
        } catch (err) {
            console.error("Failed to apply coupon:", err);
            alert(err.response?.data?.message || "Invalid or expired coupon.");
        }
    };

    const handleRemoveCoupon = async () => {
        try {
            const response = await removeCoupon(); // POST /api/cart/remove-coupon
            setCart(response.data);
            alert("Coupon removed.");
        } catch (err) {
            console.error("Failed to remove coupon:", err);
            alert("Failed to remove coupon.");
        }
    };

    const handleCheckout = () => {
        // We check the smart 'cart' object now
        if (cart && cart.items && cart.items.length > 0) {
            navigate('/checkout'); // Navigate to the new checkout page
        } else {
            alert("Your cart is empty.");
        }
    };

    // --- Render Logic ---

    // 1. Show styled loading spinner
    if (loading) {
        return (
            <div>
                <Header user={user} onLogout={onLogout} onSearch={onSearch} />
                <div className="flex justify-center items-center" style={{ minHeight: '60vh', textAlign: 'center' }}>
                    <FontAwesomeIcon icon={faSpinner} spin size="3x" className="text-blue-500" />
                    <p className="ml-4 text-2xl text-gray-600">Loading Your Cart...</p>
                </div>
                <Footer />
            </div>
        );
    }

    // 2. Show styled error message
    if (error) {
        return (
            <div>
                <Header user={user} onLogout={onLogout} onSearch={onSearch} />
                <div className="max-w-md mx-auto mt-20 p-8 bg-white shadow-lg rounded-lg text-center" style={{minHeight: '40vh', padding: '50px'}}>
                    <h2 className="text-3xl font-bold text-red-600 mb-4">Error</h2>
                    <p className="text-lg text-gray-700 mb-6">{error}</p>
                    <Link to="/" className="normal" style={{ textDecoration: 'none' }}>
                        Go Home
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    // 3. Show styled empty cart message (using your classes)
    if (!cart || !cart.items || cart.items.length === 0) {
        return (
            <div>
                <Header user={user} onLogout={onLogout} onSearch={onSearch} />
                <div className="text-center" style={{ padding: '100px 0', minHeight: '60vh' }}>
                    <h2 className="text-4xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
                    <p className="text-xl text-gray-600 mb-8">Looks like you haven't added anything yet.</p>
                    <Link to="/" className="normal" style={{ textDecoration: 'none', padding: '15px 30px' }}>
                        Continue Shopping
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    // 4. Render the full cart using YOUR original HTML structure
    return (
        <div>
            {/* Pass correct props to Header */}
            <Header user={user} onLogout={onLogout} onSearch={onSearch} />
            
            {/* YOUR ORIGINAL TABLE STRUCTURE */}
            <section id="cart-table" className="section-p1">
                <table width="100%">
                    <thead>
                        <tr>
                            <td>REMOVE</td>
                            <td>IMAGE</td>
                            <td>PRODUCT</td>
                            <td>PRICE</td>
                            <td>QUANTITY</td>
                            <td>SUBTOTAL</td>
                        </tr>
                    </thead>
                    <tbody>
                        {/* DYNAMIC DATA: Map over cart.items */}
                        {cart.items.map(item => (
                            <tr key={item.product.id}>
                                <td>
                                    {/* DYNAMIC HANDLER: Call handleRemoveItem */}
                                    <Link to="#" onClick={(e) => { e.preventDefault(); handleRemoveItem(item.product.id); }}>
                                        <FontAwesomeIcon icon={faTrash} style={{color: 'red', cursor: 'pointer'}} />
                                    </Link>
                                </td>
                                {/* DYNAMIC DATA: Use item.product... */}
                                <td><img src={item.product.imageUrl} alt={item.product.name} /></td>
                                <td>{item.product.name}</td>
                                <td>₹{item.product.price.toFixed(2)}</td>
                                <td>
                                    <input 
                                        type="number" 
                                        min="1"
                                        value={item.quantity} 
                                        onChange={(e) => handleUpdateQuantity(item.product.id, parseInt(e.target.value))}
                                        style={{ width: '60px', padding: '5px', textAlign: 'center' }}
                                    />
                                </td>
                                {/* DYNAMIC DATA: Use item.itemTotal */}
                                <td>₹{item.itemTotal.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
            
            {/* YOUR ORIGINAL COUPON/TOTALS SECTION */}
            <section id="cart-add" className="section-p1">
                <div id="coupon">
                    <h3>Apply Coupon</h3>
                    {/* DYNAMIC FORM: Wire up state and handler */}
                    <form onSubmit={handleApplyCoupon} style={{display: 'flex'}}>
                        <input 
                            type="text" 
                            placeholder="Enter Your Coupon"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                        />
                        <button type="submit" className="normal">Apply</button>
                    </form>
                    {/* Show this only if a coupon IS applied */}
                    {cart.appliedCoupon && (
                        <div style={{marginTop: '15px'}}>
                            <p>Coupon "<strong>{cart.appliedCoupon.code}</strong>" is applied!</p>
                            <button className="normal" onClick={handleRemoveCoupon} style={{background: '#aa0000', color: 'white'}}>
                                Remove Coupon
                            </button>
                        </div>
                    )}
                </div>
                <div id="subtotal">
                    <h3>Cart Totals</h3>
                    <table>
                        <tbody>
                            {/* DYNAMIC DATA: Use cart.subtotal */}
                            <tr>
                                <td>Cart Subtotal</td>
                                <td>₹{cart.subtotal.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td>Shipping</td>
                                <td>Free</td>
                            </tr>
                             {/* DYNAMIC DATA: Add discount row */}
                            <tr>
                                <td>Discount</td>
                                <td style={{color: 'green'}}>- ₹{cart.discountAmount.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td><strong>Total</strong></td>
                                {/* DYNAMIC DATA: Use cart.finalTotal */}
                                <td><strong>₹{cart.finalTotal.toFixed(2)}</strong></td>
                            </tr>
                        </tbody>
                    </table>
                    {/* DYNAMIC HANDLER: Use new handleCheckout */}
                    <button className="normal" onClick={handleCheckout}>Proceed to checkout</button>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default CartPage;

