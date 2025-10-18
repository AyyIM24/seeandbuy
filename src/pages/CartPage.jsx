import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimesCircle } from '@fortawesome/free-solid-svg-icons'; // Removed faArrowRight as it wasn't used in the component

const CartPage = ({ cartItems, onRemoveFromCart, onUpdateQuantity }) => {
    const navigate = useNavigate(); // Initialize navigate

    const calculateSubtotal = () => {
        return cartItems.reduce((total, item) => {
            // Use the numericPrice added in App.js to calculate the total
            const price = item.numericPrice || parseFloat(item.price.replace('₹', '').replace(',', ''));
            return total + (price * item.quantity);
        }, 0).toFixed(2);
    };

    const handleCheckout = () => {
        if (cartItems.length > 0) {
            navigate('/checkout'); // Navigate to the new checkout page
        } else {
            console.log("Cart is empty. Cannot proceed to checkout.");
        }
    };

    return (
        <div>
            <Header />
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
                        {cartItems.map(item => {
                            const price = item.numericPrice || parseFloat(item.price.replace('₹', '').replace(',', ''));
                            return (
                                <tr key={item.id}>
                                    <td>
                                        <Link to="#" onClick={(e) => { e.preventDefault(); onRemoveFromCart(item.id); }}>
                                            <FontAwesomeIcon icon={faTimesCircle} />
                                        </Link>
                                    </td>
                                    <td><img src={item.image} alt={item.name} /></td>
                                    <td>{item.name}</td>
                                    <td>{item.price}</td>
                                    <td>
                                        <input 
                                            type="number" 
                                            min="1"
                                            value={item.quantity} 
                                            onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value))}
                                        />
                                    </td>
                                    <td>₹{(price * item.quantity).toFixed(2)}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </section>
            
            <section id="cart-add" className="section-p1">
                <div id="coupon">
                    <h3>Apply Coupon</h3>
                    <div>
                        <input type="text" placeholder="Enter Your Coupon" />
                        <button className="normal">Apply</button>
                    </div>
                </div>
                <div id="subtotal">
                    <h3>Cart Totals</h3>
                    <table>
                        <tbody>
                            <tr>
                                <td>Cart Subtotal</td>
                                <td>₹{calculateSubtotal()}</td>
                            </tr>
                            <tr>
                                <td>Shipping</td>
                                <td>Free</td>
                            </tr>
                            <tr>
                                <td><strong>Total</strong></td>
                                <td><strong>₹{calculateSubtotal()}</strong></td>
                            </tr>
                        </tbody>
                    </table>
                    <button className="normal" onClick={handleCheckout}>Proceed to checkout</button>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default CartPage;
