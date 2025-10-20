import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart, faSearch, faUserCircle, faUser, faSignOutAlt, faClipboardList, faTachometerAlt } from '@fortawesome/free-solid-svg-icons';

// --- Reusable Component: Header (from your Header.jsx) ---
const Header = ({ user, onLogout, onSearch }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState(''); 
    const isAdmin = user?.username === 'admin';

    const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
    const toggleProfileDropdown = () => setIsProfileDropdownOpen(!isProfileDropdownOpen);

    const handleLogoutClick = () => {
        if (onLogout) onLogout();
        setIsProfileDropdownOpen(false);
    };
    
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (onSearch && searchQuery.trim() !== '') {
            onSearch(searchQuery);
        }
        setSearchQuery(''); 
    };

    const filterFunction = (event) => {
        const filter = event.target.value.toUpperCase();
        const div = document.getElementById("myDropdown");
        if (!div) return;
        const a = div.getElementsByTagName("a");
        for (let i = 0; i < a.length; i++) {
            const txtValue = a[i].textContent || a[i].innerText;
            if (txtValue.toUpperCase().indexOf(filter) > -1) {
                a[i].style.display = "";
            } else {
                a[i].style.display = "none";
            }
        }
    };

    return (

        <div style={{ position: 'fixed', top: 0, zIndex: 1001, backgroundColor: 'white',width: '100%' }}>
            <section id="header">
                <Link to="/"><img src="/images/Extras/LOGO FINAL.png" className="logo" alt="E-Commerce Store Logo" /></Link>
                <div className="dropdown">
                    <button onClick={toggleDropdown} className="dropbtn">All</button>
                    <div id="myDropdown" className={`dropdown-content ${isDropdownOpen ? 'show' : ''}`}>
                        <input type="text" placeholder="Search.." id="myInput" onKeyUp={filterFunction} />
                        <Link to="/stationary" onClick={() => setIsDropdownOpen(false)}>Stationery</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Toys</Link>
                        <Link to="/electronics" onClick={() => setIsDropdownOpen(false)}>Electronics</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Clothing</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Home Appliances</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>C&B Products</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Home Decore</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Tools And Accesories</Link>
                        <Link to="/aboutus" onClick={() => setIsDropdownOpen(false)}>About Us</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Blog</Link>
                        <Link to="/contact" onClick={() => setIsDropdownOpen(false)}>Contact</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Support</Link>
                    </div>
                </div>
                <div className="topnav">
                    <div className="search-container">
                        <form onSubmit={handleSearchSubmit}>
                            <input 
                                type="text" 
                                placeholder="Search.." 
                                name="search" 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button type="submit"><FontAwesomeIcon icon={faSearch} /></button>
                        </form>
                    </div>
                </div>
                <div>
                    <ul id="navbar">
                        <li><Link className="active" to="/">HOME</Link></li>
                        {!user && <li><Link to="/login">LOGIN</Link></li>}
                        {!user && <li><Link to="/register">REGISTER</Link></li>}
                        <li><Link to="/contact">CONTACT</Link></li>
                        <li><Link to="/cart"><FontAwesomeIcon icon={faShoppingCart} /></Link></li>
                        {user && (
                            <li className="profile-dropdown-container">
                                <span className="profile-icon" onClick={toggleProfileDropdown}>
                                    <FontAwesomeIcon icon={faUserCircle} size="2x" />
                                </span>
                                {isProfileDropdownOpen && (
                                    <div className="profile-dropdown-menu">
                                        <div className="profile-header"><span>Hello, {user.username}</span></div>
                                        {isAdmin && (
                                            <Link to="/admin-dashboard" onClick={() => setIsProfileDropdownOpen(false)}>
                                                <FontAwesomeIcon icon={faTachometerAlt} className="mr-2" /> Admin Dashboard
                                            </Link>
                                        )}
                                        <Link to="/your-account" onClick={() => setIsProfileDropdownOpen(false)}>
                                            <FontAwesomeIcon icon={faUser} className="mr-2" /> Your Account
                                        </Link>
                                        <Link to="/your-orders" onClick={() => setIsProfileDropdownOpen(false)}>
                                            <FontAwesomeIcon icon={faClipboardList} className="mr-2" /> Your Orders
                                        </Link>
                                        <Link to="/cart" onClick={() => setIsProfileDropdownOpen(false)}>
                                            <FontAwesomeIcon icon={faShoppingCart} className="mr-2" /> Your Cart
                                        </Link>
                                        <Link to="/customer-service" onClick={() => setIsProfileDropdownOpen(false)}>
                                            <FontAwesomeIcon icon={faUser} className="mr-2" /> Customer Service
                                        </Link>
                                        <div className="dropdown-divider"></div>
                                        <Link to="#" onClick={handleLogoutClick}>
                                            <FontAwesomeIcon icon={faSignOutAlt} className="mr-2" /> Sign Out
                                        </Link>
                                    </div>
                                )}
                            </li>
                        )}
                    </ul>
                </div>
            </section>
            <section id="exheader">
                <div className="w3-container"></div>
                <div>
                    <ul id="menu">
                        <li><Link to="#">TODAY'S DEAL</Link></li>
                        <li><Link to="#">SEASON SPECIAL</Link></li>
                        <li><Link to="#">GIFTS</Link></li>
                        <li><Link to="#">BLOG</Link></li>
                        <li><Link to="/aboutus">ABOUT</Link></li>
                    </ul>
                </div>
            </section>
        </div>
    );
};

// --- Reusable Component: Footer (from your Footer.jsx) ---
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
                        <i className="fab fa-facebook-f"></i> <i className="fab fa-twitter"></i> <i className="fab fa-instagram"></i>
                        <i className="fab fa-youtube"></i> <i className="fab fa-pinterest-p"></i>
                    </div>
                </div>
            </div>
            <div className="col">
                <h4 style={{fontSize: '20px'}}><u>About</u></h4>
                <Link to="#">About Us</Link> <Link to="#">Delivery Information</Link> <Link to="#">Privacy Policy</Link>
                <Link to="#">Terms & Conditions</Link> <Link to="#">Contact Us</Link>
            </div>
            <div className="col">
                <h4 style={{fontSize: '20px'}}><u>My Account</u></h4>
                <Link to="/login">Sign In</Link> <Link to="/cart">View Cart</Link> <Link to="/your-wishlist">My Wishlist</Link>
                <Link to="/your-orders">Track My Order</Link> <Link to="/customer-service">Help</Link>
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

// --- Reusable Component: ProductSlider (from your ProductSlider.jsx) ---
const ProductSlider = ({ images }) => {
    const visibleImages = 6;
    const [slideIndex, setSlideIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSlideIndex(prevIndex => (prevIndex >= images.length - visibleImages ? 0 : prevIndex + 1));
        }, 2000);
        return () => clearInterval(interval);
    }, [images.length, visibleImages]);

    const containerStyle = {
        transform: `translateX(-${(100 / images.length) * slideIndex}%)`,
        width: `${(96 / visibleImages) * images.length}%`,
        transition: 'transform 0.5s'
    };

    return (
        <div className="product-slider" style={{margin:'10px 20px'}} >
            <div className="slider-viewport" >
                <div className="products" style={containerStyle}>
                    {images.map((src, index) => (
                        <img 
                            key={index} 
                            src={src} 
                            alt="" 
                            style={{ height: '250px', objectFit: 'contain' }} 
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- Reusable Component: VideoSlider (adapted for Stationery) ---
const VideoSlider = ({ videoSrc, images, brandLogo, centerText }) => {
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef(null);
    const [slideIndex, setSlideIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSlideIndex(prevIndex => (prevIndex + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [images.length]);

    const nextSlide = (e) => { e.preventDefault(); setSlideIndex(prevIndex => (prevIndex + 1) % images.length); };
    const prevSlide = (e) => { e.preventDefault(); setSlideIndex(prevIndex => (prevIndex - 1 + images.length) % images.length); };
    
    const togglePlay = () => {
        if (videoRef.current.paused) {
            videoRef.current.play();
            setIsPlaying(true);
        } else {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    };

    const toggleMute = () => {
        videoRef.current.muted = !videoRef.current.muted;
        setIsMuted(videoRef.current.muted);
    };

    return (
        <section id="video-slider">
            <div className="container">
                <div className="slider-section">
                    <div className="slideshow-container">
                        {images.map((image, index) => (
                            <img key={index} className="slides" src={image} style={{display: index === slideIndex ? 'block' : 'none' }} alt="" />
                        ))}
                        <a className="prev" onClick={prevSlide}>&#10094;</a>
                        <a className="next" onClick={nextSlide}>&#10095;</a>
                    </div>
                </div>
                <div className="center-text">
                    <h1>{centerText[0]}<br /><Link to="#"><img src={brandLogo} className="logo1" alt="" /></Link><br /> {centerText[1]} <br /> {centerText[2]} </h1>
                </div>
                <div className="video-section">
                    <div className="custom-video-container">
                        <video id="myVideo" src={videoSrc} ref={videoRef} autoPlay muted loop playsInline></video>
                        <div className="custom-controls">
                            <button id="playBtn" className="control-btn" onClick={togglePlay}>
                                <span id="playIcon" style={{display: isPlaying ? 'none' : 'inline'}}>&#9654;</span>
                                <span id="pauseIcon" style={{display: isPlaying ? 'inline' : 'none'}}>&#10073;&#10073;</span>
                            </button>
                            <button id="muteBtn" className="control-btn" onClick={toggleMute}>
                                <span id="muteIcon" style={{display: isMuted ? 'inline' : 'none'}}>&#128263;</span>
                                <span id="unmuteIcon" style={{display: isMuted ? 'none' : 'inline'}}>&#128266;</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};


// --- MAIN STATIONERY PAGE COMPONENT ---
const StationeryPage = ({ onAddToCart, user, onLogout }) => {
    const navigate = useNavigate();

    const heroImages = [
        "/images/Hero/h1.png", "/images/Hero/apsara.webp", "/images/Hero/ok5.png",
        "/images/Hero/ap2.webp", "/images/Hero/ok4.gif", "/images/Hero/dom_ban.png",
    ];
    const stationerySliderImages = [
        "Products/Stationery/Apsara/p1.png","Products/Stationery/Apsara/p2.png","Products/Stationery/Apsara/p3.png",
        "Products/Stationery/Apsara/p4.png","Products/Stationery/Apsara/p5.png","Products/Stationery/Apsara/p5.webp",
        "Products/Stationery/Apsara/p6.webp","Products/Stationery/Apsara/p7.webp","Products/Stationery/Apsara/p8.webp",
        "Products/Stationery/Apsara/p9.webp","Products/Stationery/Apsara/p10.webp","Products/Stationery/Apsara/p11.webp",
        "Products/Stationery/Apsara/p12.webp","Products/Stationery/Apsara/p13.webp","Products/Stationery/Apsara/p14.webp",
        "Products/Stationery/Apsara/p15.jpg","Products/Stationery/Apsara/p16.webp","Products/Stationery/Apsara/p18.webp",

    ];
    const artSupplySliderImages = [
        "/products/Stationery/s12.webp","/products/Stationery/s13.webp","/products/Stationery/s14.webp",
        "/products/Stationery/s15.webp","/products/Stationery/s16.webp","/products/Stationery/s17.webp", 
        "/products/Stationery/s18.webp","/products/Stationery/s1.webp","/products/Stationery/s2.webp",
        "/products/Stationery/s3.webp","/products/Stationery/s4.webp","/products/Stationery/s5.webp",
        "/products/Stationery/s6.webp","/products/Stationery/s7.webp","/products/Stationery/s8.webp",
        "/products/Stationery/s9.webp","/products/Stationery/s10.webp","/products/Stationery/s11.webp",
    ];
    const allProducts = [
        { id: 1, image: "/products/Stationery/Doms/1.png", brand: "Doms", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 2, image: "/products/Stationery/Apsara/1.webp", brand: "Apsara", name: "Apsara Stationery Kit Bag", price: "₹500", stars: 5 },
        { id: 3, image: "/products/Stationery/Doms/2.webp", brand: "Doms", name: "Doms Smart School Kit", price: "₹300", stars: 5 },
        { id: 4, image: "/products/Stationery/Faber-Castell/1.webp", brand: "Faber-Castell", name: "Faber-Castell 24 Acrylic Colours", price: "₹190", stars: 5 },
        { id: 5, image: "/products/Stationery/Doms/p1.png", brand: "Doms", name: "Doms 20 Pieces set", price: "₹200", stars: 5 },
        { id: 6, image: "/products/Stationery/Doms/p2.png", brand: "Doms", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 7, image: "/products/Stationery/Apsara/p3.png", brand: "Apsara", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 8, image: "/products/Stationery/Doms/p4.webp", brand: "Doms", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 9, image: "/products/Stationery/Apsara/p5.webp", brand: "Apsara", name: "Mechano Eraser", price: "₹200", stars: 5 },
        { id: 10, image: "/products/Stationery/Doms/p6.webp", brand: "Doms", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 11, image: "/products/Stationery/Doms/p7.webp", brand: "Doms", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 12, image: "/products/Stationery/Apsara/p4.png", brand: "Apsara", name: "Rule / Scale", price: "₹15", stars: 5 },
        { id: 13, image: "/products/Stationery/Doms/p9.webp", brand: "Doms", name: "Doms Moellding Dough", price: "₹400", stars: 5 },
        { id: 14, image: "/products/Stationery/Doms/p10.webp", brand: "Doms", name: "Doms Smart Modelling Dough|Combination of 11 Dough", price: "₹600", stars: 5 },
        { id: 15, image: "/products/Stationery/Doms/p11.webp", brand: "Doms", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 16, image: "/products/Stationery/Hauser/h1.webp", brand: "Hauser", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 17, image: "/products/Stationery/Doms/p13.webp", brand: "Doms", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 18, image: "/products/Stationery/Doms/p14.webp", brand: "Doms", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 19, image: "/products/Stationery/Doms/p15.webp", brand: "Doms", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 20, image: "/products/Stationery/Doms/p16.webp", brand: "Doms", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 21, image: "/products/Stationery/Doms/p17.webp", brand: "Doms", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 22, image: "/products/Stationery/Doms/p18.webp", brand: "Doms", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 23, image: "/products/Stationery/Hauser/h2.webp", brand: "Hauser", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 24, image: "/products/Stationery/Faber-Castell/2.webp", brand: "Faber-Castell", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 25, image: "/products/Stationery/Hauser/h3.webp", brand: "Hauser", name: "Hauser Germany XO 0.7mm Ball Pen Box Pack | Sleek Body & Minimalistic Design", price: "₹120", stars: 3 },
        { id: 26, image: "/products/Stationery/Apsara/2.webp", brand: "Apsara", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 27, image: "/products/Stationery/Apsara/p5.webp", brand: "Apsara", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 28, image: "/products/Stationery/Hauser/h4.webp", brand: "Hauser", name: "Hauser Mathematical Drawing Instrument Box Pack | Silver Matt Finish Instruments", price: "₹200", stars: 4 },
        { id: 29, image: "/products/C&B Products/15.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 30, image: "/products/C&B Products/16.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 31, image: "/products/C&B Products/11.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 32, image: "/products/C&B Products/10.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 33, image: "/products/C&B Products/14.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 34, image: "/products/C&B Products/13.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 35, image: "/products/C&B Products/1.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 36, image: "/products/C&B Products/2.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 37, image: "/products/C&B Products/3.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 38, image: "/products/C&B Products/4.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 39, image: "/products/C&B Products/5.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 40, image: "/products/C&B Products/9.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 41, image: "/products/C&B Products/8.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 42, image: "/products/C&B Products/7.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 43, image: "/products/C&B Products/6.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
        { id: 44, image: "/products/C&B Products/12.webp", brand: "C&B", name: "Doms Smart Kit|Combination of 12 Stationery Items", price: "₹400", stars: 5 },
    ];
    
    // --- STATE AND REFS ---
    const [heroIndex, setHeroIndex] = useState(0);
    const heroSliderIntervalRef = useRef(null);
    
    // --- EFFECTS and LOGIC ---
    useEffect(() => {
        heroSliderIntervalRef.current = setInterval(() => {
            setHeroIndex(prevIndex => (prevIndex + 1) % heroImages.length);
        }, 3000);
        return () => clearInterval(heroSliderIntervalRef.current);
    }, [heroImages.length]);

    const resetHeroInterval = () => {
        clearInterval(heroSliderIntervalRef.current);
        heroSliderIntervalRef.current = setInterval(() => {
            setHeroIndex(prevIndex => (prevIndex + 1) % heroImages.length);
        }, 3000);
    };
    const nextHeroSlide = (e) => { e.preventDefault(); setHeroIndex(p => (p + 1) % heroImages.length); resetHeroInterval(); };
    const prevHeroSlide = (e) => { e.preventDefault(); setHeroIndex(p => (p - 1 + heroImages.length) % heroImages.length); resetHeroInterval(); };
    const renderStars = (numStars) => [...Array(5)].map((_, i) => <FontAwesomeIcon key={i} icon={faStar} color={i < numStars ? "gold" : "lightgray"} />);
    
    // --- MAIN RENDER METHOD ---
    return (
        <div style={{width: '100%', overflowX: 'hidden'}}>
            <Header />
            <main>
                <section id="hero">
                    <div className="header-slider">
                        <a href="#" className="control_prev" onClick={prevHeroSlide}>&#10094;</a>
                        <a href="#" className="control_next" onClick={nextHeroSlide}>&#10095;</a>
                        {heroImages.map((image, index) => (
                            <img
                                key={index}
                                style={{ 
                                    display: index === heroIndex ? 'block' : 'none',
                                    marginTop: '140px',
                                    width: '100%',
                                    height: '700px',
                                    objectFit: 'cover'
                                }}
                                src={image}
                                className="header-imp2"
                                alt={`Slide ${index + 1}`}
                            />
                        ))}
                    </div>
                    <div className="title">
                        <h4 style={{fontSize:'40px',color:'rgba(31, 105, 109, 0.851)',zIndex:'1000'}}>Best Selling Products To Buy Now</h4>
                    </div>
                </section>

                <section id="slider" style={{ padding: '0 40px', marginTop: '-40px' }} className="section-p1">
                    <ProductSlider images={stationerySliderImages} />
                </section>
                
                <section id="box">
                    <div className="box-section"><h4 style={{fontSize:'40px'}} className="text">Quick Exam Preparation</h4></div>
                    <div className="c-img">
                        <img src="/products/stationery/apsara/ap1.jpg" className="bb" alt="" />
                        <img src="/products/stationery/apsara/ap2.jpg" className="bb" alt="" />
                        <img src="/products/stationery/apsara/ap3.jpg" className="bb" alt="" />
                        <img src="/products/stationery/apsara/ap4.webp" className="bb" alt="" />
                    </div>
                </section>

                <section id="brand-name">
                    <h4 className="text"style={{fontSize:'30px'}} >Brands To Visit</h4>
                    <div className="brand-img">
                        <Link to="/doms"><img src="/images/Box1/1.png" alt="" /></Link>
                        <img src="/images/Box1/2.png" alt="" /><img src="/images/Box1/3.png" alt="" /><img src="/images/Box1/4.png" alt="" />
                    </div>
                </section>
                
                <section id="sam-banner">
                    <div className="banner"><img src="/products/Electronics/Untitled design.png" className="img" alt="" /></div>
                    <div className="banner-prod">
                        <img src="/products/Stationery/Doms/p10.webp" className="img2" alt="" />
                        <img src="/products/Stationery/Apsara/2.webp" className="img2" alt="" />
                        <img src="/products/Stationery/Faber-Castell/1.webp" className="img2" alt="" />
                        <img src="/products/Stationery/Doms/p18.webp" className="img2" alt="" />
                        <img src="/products/Stationery/Doms/p16.webp" className="img2" alt="" />
                        <img src="/products/Stationery/Faber-Castell/2.webp" className="img2" alt="" />
                        <img src="/products/Stationery/Doms/p16.webp" className="img2" alt="" />
                        <img src="/products/Stationery/Faber-Castell/2.webp" className="img2" alt="" />
                    </div>
                </section>

                <section id="products" className="section-p1">
                    <h3 style={{fontSize:'40px'}}>Featured Products</h3>
                    <div className="pro-container">
                        {allProducts.slice(0, 28).map(product => (
                            <div className="pro" key={product.id}>
                                <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} /></Link>
                                <div className="decs">
                                    <span>{product.brand}</span>
                                    <h5>{product.name}</h5>
                                    <div className="star">{renderStars(product.stars)}</div>
                                    <h4>{product.price}</h4>
                                </div>
                                <Link to="#" onClick={(e) => { e.preventDefault(); if(onAddToCart) onAddToCart(product); }}><FontAwesomeIcon icon={faShoppingCart} className='cart' /></Link>
                            </div>
                        ))}
                    </div>
                </section>
                
                <section id="banner-c" className="section-m1" style={{
                backgroundImage: 'url("/Products/Stationery/Doms/banner.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '800px',
                maxWidth: '100%',
                marginLeft: '40px',
                marginRight: '40px',
                borderRadius: '100px'
            }}>
                </section>
                
                <VideoSlider 
                    videoSrc="/Products/Stationery/Doms/video.mp4"
                    images={[
                        "/products/Stationery/Doms/p8.png", "/products/Stationery/Doms/p7.webp", 
                        "/products/Stationery/Doms/p1.png", "/products/Stationery/Doms/p12.webp",
                        "/products/Stationery/Doms/p13.webp", "/products/Stationery/Doms/p16.webp",
                        "/products/Stationery/Doms/p15.webp", "/products/Stationery/Doms/p8.png"
                    ]}
                    brandLogo="/images/Box1/2.png"
                    centerText={["Doms", "EVERY AMBITION", "NEEDS PREPARATION"]}
                />
                
                <section id="banner-slider">
                    <img src="/products/stationery/banner-1.png" className="b-img" alt="" />
                </section>
                
                <section id="slider2" className="section-p1">
                    <ProductSlider images={artSupplySliderImages} />
                </section>
                
                <section>
                    <img src="/products/Electronics/50._CB583200928_.png" className="offer" alt="" />
                    <img src="/products/Electronics/wfh._CB583200928_.png" className="offer" alt="" />
                    <img src="/products/Electronics/sdd._CB583200928_.png" className="offer" alt="" />
                    <img src="/products/Electronics/199._CB583200928_.png" className="offer" alt="" />
                </section>
                
                <section id="products" className="section-p1">
                    <h3 style={{fontSize:'35px'}}>New Arrivals</h3>
                    <h3>C&B Products</h3>
                    <div className="pro-container">
                        {allProducts.slice(28).map(product => (
                            <div className="pro" key={product.id}>
                                <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} /></Link>
                                <div className="decs">
                                    <span>{product.brand}</span>
                                    <h5>{product.name}</h5>
                                    <div className="star">{renderStars(product.stars)}</div>
                                    <h4>{product.price}</h4>
                                </div>
                                <Link to="#" onClick={(e) => { e.preventDefault(); if(onAddToCart) onAddToCart(product); }}><FontAwesomeIcon icon={faShoppingCart} className='cart' /></Link>
                            </div>
                        ))}
                    </div>
                </section>
                
                <section id="clr">
                    <h4>Shop By Category</h4>
                    <div className="clr-p">
                        <img src="/products/stationery/pe.png" alt="" />
                        <img src="/products/stationery/P.png" alt="" />
                        <img src="/products/stationery/e (1).png" alt="" />
                        <img src="/products/stationery/s.png" alt="" />

                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default StationeryPage;