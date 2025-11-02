import React, { useState } from 'react'; // <-- REMOVED useEffect
import { Link, useNavigate } from 'react-router-dom'; // <-- ADDED useNavigate
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart, faArrowRight, faSpinner } from '@fortawesome/free-solid-svg-icons'; // <-- ADDED faSpinner
import Header from '../components/Header';
import Footer from '../components/Footer';
// --- REMOVED apiService ---
import { addToCart } from '../services/cartService'; // <-- ADDED Import

// --- NEW: Page now receives props from App.js ---
const TodaysDealPage = ({user, onLogout, onSearch, products, loading}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 12; 
    const navigate = useNavigate(); 

    // --- REMOVED: const domsProducts = [...] ---
    // --- REMOVED: useEffect to fetch data ---
    // --- REMOVED: state for products, loading, error ---

    // --- NEW: Add to Cart Handler ---
    
    
    // --- THIS IS THE FIX ---
    // 1. Convert the 'products' OBJECT prop into an ARRAY
    
    
    // 2. Filter the ARRAY to ONLY get "Doms" products.
    // We check `product.brand` because the `products` prop is the full list.
    
    // --- END OF FIX ---

    // --- Logic now uses the filtered 'domsProducts' list ---
    

    return (
        <div>
             <Header user={user} onLogout={onLogout} onSearch={onSearch} />
            <div className="doms-page-container">
            <div class="header-img" style={{margin:"20px 30px",marginTop:"50px"}}>
            <img style={{maxWidth:"90%",height:"500px",display:"block",marginLeft:"70px"}} src="images/Extras/TD.png" alt="Hot Wheels" />
            </div>
                
            <section id="coupon-section" class="section-p1" style={{margin:"20px 30px"}}>
    
    <div id="countdown-timer">
        <h2>🎉 Countdown to the New Year Sale! 🎉</h2>
        <div id="timer-display">
            <div class="time-box">
                <span id="days">00</span>
                <p>Days</p>
            </div>
            <div class="time-box">
                <span id="hours">00</span>
                <p>Hours</p>
            </div>
            <div class="time-box">
                <span id="minutes">00</span>
                <p>Minutes</p>
            </div>
            <div class="time-box">
                <span id="seconds">00</span>
                <p>Seconds</p>
            </div>
        </div>
    </div>
    
    <div id="coupon-container">
        <div class="coupon-box">
            <h4>WINTER25 - 25% OFF!</h4>
            <p>Get **25% off** on all products site-wide! Stock up for the winter season.</p>
            <span class="coupon-code">WINTER25</span>
        </div>

        <div class="coupon-box">
            <h4>FLAT100 - ₹100 OFF!</h4>
            <p>A special discount of **₹100 off** on any purchase.</p>
            <span class="coupon-code">FIRST100</span>
        </div>
    </div>
    
</section>
                
             
                
               
                
            </div>
            <Footer />
        </div>
    );
};

export default TodaysDealPage;

