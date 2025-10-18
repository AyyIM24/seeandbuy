import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="section-p1">
            <div className="col">
                <img src="/images/Extras/LOGO FINAL.png" className="logo" alt="" />
                <h4 style={{fontSize: '20px'}}><u>Contact</u></h4>
                <p><strong>Address:</strong> 83-b/54/Kavery Adhyapak Vinoba bhave Nagar Kurla(W) Mumbai-70</p>
                <p><strong>Phone:</strong> +91 9320153664 / +91 7738993187</p>
                <p><strong>Hours:</strong> 24hrs, Mon-Sun</p>
                <div className="follow">
                    <h4 style={{fontSize: '20px'}}><u>Follow Us</u></h4>
                    <div className="icon">
                        <i className="fab fa-facebook-f"></i>
                        <i className="fab fa-twitter"></i>
                        <i className="fab fa-instagram"></i>
                        <i className="fab fa-youtube"></i>
                        <i className="fab fa-pinterest-p"></i>
                    </div>
                </div>
            </div>
            <div className="col">
                <h4 style={{fontSize: '20px'}}><u>About</u></h4>
                <Link to="#">About Us</Link>
                <Link to="#">Delivery Information</Link>
                <Link to="#">Privacy Policy</Link>
                <Link to="#">Terms & Conditions</Link>
                <Link to="#">Contact Us</Link>
            </div>
            <div className="col">
                <h4 style={{fontSize: '20px'}}><u>My Account</u></h4>
                <Link to="/login">Sign In</Link>
                <Link to="/cart">View Cart</Link>
                <Link to="/your-wishlist">My Wishlist</Link>
                <Link to="/your-orders">Track My Order</Link>
                <Link to="/customer-service">Help</Link>
            </div>
            <div className="class install">
                <h4 style={{fontSize: '20px'}}><u>Install App</u></h4>
                <p>From App Store Or Google Play</p>
                <div className="row">
                    <img src="/images/Extras/8.jpg" alt="" />
                    <img src="/images/Extras/play-store.gif" alt="" />
                </div>
                <p>Secured Payment Gateways</p>
                <img src="/images/Extras/R.jpeg" alt="" />
                <img src="/images/Extras/Untitled design.png" alt="" />
                <img src="/images/Extras/Untitled design (1).png" alt="" />
            </div>
            <div className="copyright">
                <p>© 2025,C&B.com,Inc. or its affiliates</p>
            </div>
        </footer>
    );
};

export default Footer;