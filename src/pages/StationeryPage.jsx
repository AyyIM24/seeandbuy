import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart, faSearch, faUserCircle, faUser, faSignOutAlt, faClipboardList, faTachometerAlt } from '@fortawesome/free-solid-svg-icons';

// --- ADDED IMPORTS ---
// We now import your shared Header and Footer
import Header from '../components/Header';
import Footer from '../components/Footer';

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
        <div >
            
            {/* --- THIS IS THE FIX --- */}
            {/* We now call the imported Header and pass it the props */}
            <Header user={user} onLogout={onLogout} />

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
                                    marginTop: '50px',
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
            
            {/* This now correctly uses the imported Footer component */}
            <Footer />
        </div>
    );
};

export default StationeryPage;