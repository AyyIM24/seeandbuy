import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart } from '@fortawesome/free-solid-svg-icons';

const StationeryPage = () => {
    // Logic for Hero Slider
    const heroImages = [
        "/images/Hero/ap2.webp", "/images/Hero/ok.gif", "/images/Hero/ok5.png",
        "/images/Hero/s4.png", "/images/Hero/Untitled design_stat.png", "/images/Hero/Untitled design_stat(1).png"
    ];
    const [heroIndex, setHeroIndex] = useState(0);
    const heroSliderIntervalRef = useRef(null);

    useEffect(() => {
        heroSliderIntervalRef.current = setInterval(() => {
            setHeroIndex(prevIndex => (prevIndex + 1) % heroImages.length);
        }, 3000);
        return () => clearInterval(heroSliderIntervalRef.current);
    }, [heroImages.length]);

    const nextHeroSlide = (e) => {
        e.preventDefault();
        setHeroIndex(prevIndex => (prevIndex + 1) % heroImages.length);
        clearInterval(heroSliderIntervalRef.current);
        heroSliderIntervalRef.current = setInterval(() => {
            setHeroIndex(prevIndex => (prevIndex + 1) % heroImages.length);
        }, 3000);
    };

    const prevHeroSlide = (e) => {
        e.preventDefault();
        setHeroIndex(prevIndex => (prevIndex - 1 + heroImages.length) % heroImages.length);
        clearInterval(heroSliderIntervalRef.current);
        heroSliderIntervalRef.current = setInterval(() => {
            setHeroIndex(prevIndex => (prevIndex + 1) % heroImages.length);
        }, 3000);
    };

    // Data for the Product Sliders
    const stationerySliderImages = [
        "/products/Stationery/stat1.jpg", "/products/Stationery/stat2.jpg", "/products/Stationery/stat3.jpg",
        "/products/Stationery/stat4.jpg", "/products/Stationery/stat5.jpg", "/products/Stationery/stat6.jpg",
        "/products/Stationery/stat7.jpg", "/products/Stationery/stat8.jpg", "/products/Stationery/stat9.jpg",
        "/products/Stationery/stat10.jpg", "/products/Stationery/stat11.jpeg", "/products/Stationery/stat12.jpeg",
        "/products/Stationery/stat13.jpeg", "/products/Stationery/stat14.jpeg", "/products/Stationery/stat15.webp",
        "/products/Stationery/stat16.webp", "/products/Stationery/stat17.jpg", "/products/Stationery/stat18.jpg"
    ];
    const artSupplySliderImages = [
        "/products/Stationery/a1.png", "/products/Stationery/a2.png", "/products/Stationery/a3.png",
        "/products/Stationery/a4.png", "/products/Stationery/a5.png", "/products/Stationery/a6.png",
        "/products/Stationery/a7.png", "/products/Stationery/a8.jpg", "/products/Stationery/a9.png",
        "/products/Stationery/a10.png", "/products/Stationery/a11.jpg", "/products/Stationery/a12.jpg",
        "/products/Stationery/a13.jpg", "/products/Stationery/a14.jpg", "/products/Stationery/a15.gif",
        "/products/Stationery/a16.jpg", "/products/Stationery/a17.jpg", "/products/Stationery/a18.jpg"
    ];

    // Logic for Product Sliders
    const [stationerySlideIndex, setStationerySlideIndex] = useState(0);
    const [artSupplySlideIndex, setArtSupplySlideIndex] = useState(0);
    const visibleImages = 6;

    useEffect(() => {
        const interval = setInterval(() => {
            setStationerySlideIndex(prevIndex => {
                const maxIndex = stationerySliderImages.length - visibleImages;
                return prevIndex >= maxIndex ? 0 : prevIndex + 1;
            });
        }, 2000);
        return () => clearInterval(interval);
    }, [stationerySliderImages.length, visibleImages]);

    useEffect(() => {
        const interval = setInterval(() => {
            setArtSupplySlideIndex(prevIndex => {
                const maxIndex = artSupplySliderImages.length - visibleImages;
                return prevIndex >= maxIndex ? 0 : prevIndex + 1;
            });
        }, 2000);
        return () => clearInterval(interval);
    }, [artSupplySliderImages.length, visibleImages]);

    const stationeryContainerStyle = {
        transform: `translateX(-${(100 / stationerySliderImages.length) * stationerySlideIndex}%)`,
        width: `${(96 / visibleImages) * stationerySliderImages.length}%`,
        transition: 'transform 0.5s'
    };
    
    const artSupplyContainerStyle = {
        transform: `translateX(-${(100 / artSupplySliderImages.length) * artSupplySlideIndex}%)`,
        width: `${(96 / visibleImages) * artSupplySliderImages.length}%`,
        transition: 'transform 0.5s'
    };

    // Logic for Video Controls
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef(null);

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

    // Logic for Slideshow-container next/prev buttons
    // NOTE: Keeping Samsung folder path for structural consistency, but you should change the images to Doms/Apsara/etc.
    const slideshowImages = [
        "/products/Electronics/Samsung/10.png", "/products/Electronics/Samsung/9.png", "/products/Electronics/Samsung/11.png",
        "/products/Electronics/Samsung/12.png", "/products/Electronics/Samsung/13.png", "/products/Electronics/Samsung/14.png",
        "/products/Electronics/Samsung/15.png", "/products/Electronics/Samsung/16.jpg"
    ];
    const [slideshowIndex, setSlideshowIndex] = useState(0);

    const nextSlideShow = (e) => {
        e.preventDefault();
        setSlideshowIndex(prevIndex => (prevIndex + 1) % slideshowImages.length);
    };

    const prevSlideShow = (e) => {
        e.preventDefault();
        setSlideshowIndex(prevIndex => (prevIndex - 1 + slideshowImages.length) % slideshowImages.length);
    };

    const featuredProducts = [
        {
            id: 1,
            image: "/products/Stationery/Doms/1.png",
            brand: "Doms",
            name: "Doms Smart Kit|Combination of 12 Stationery Items",
            stars: 5,
            price: "₹400",
        },
        {
            id: 2,
            image: "/products/Stationery/Apsara/1.webp",
            brand: "Apsara",
            name: "Apsara My Kit|Contains 18 Stationery Items",
            stars: 5,
            price: "₹200",
        },
        {
            id: 3,
            image: "/products/Stationery/Doms/2.webp",
            brand: "Doms",
            name: "Doms Pencil Box Set  | Scale   | Fancy Eraser",
            stars: 4,
            price: "₹80",
        },
        {
            id: 4,
            image: "/products/Stationery/Faber-Castell/1.webp",
            brand: "Faber-Castell",
            name: "Faber-Castell Student Acrylic 9 ml Set of 24 (Red)",
            stars: 5,
            price: "₹300",
        },
        {
            id: 5,
            image: "/products/Clothing/Being Human/1.webp",
            brand: "Being Human",
            name: "Black Cargo|Soft Best Quality Multiple Pockets",
            stars: 5,
            price: "₹800",
        },
        {
            id: 6,
            image: "/products/Clothing/Addidas/1.webp",
            brand: "H&M",
            name: "T-Shirt|Green Lining|Best In Polo T-Shirt",
            stars: 3,
            price: "₹1,100",
        },
        {
            id: 7,
            image: "/products/Electronics/Samsung/1.webp",
            brand: "Samsung",
            name: "Samsung Galaxy S24 Ultra 5G with Galaxy AI (Titanium Gray)",
            stars: 5,
            price: "₹94,000",
        },
        {
            id: 8,
            image: "/products/Electronics/Apple/1.webp",
            brand: "Apple",
            name: "Apple 2025 MacBook Air (13-inch, 256GB) - Midnight",
            stars: 5,
            price: "₹93,000",
        },
        {
            id: 9,
            image: "/products/Home Appliences/Phillips/1.webp",
            brand: "Phillips",
            name: "Philips One Blade Face Hybrid Trimmer & Shaver For Men",
            stars: 4,
            price: "₹1,800",
        },
        {
            id: 10,
            image: "/products/Home Appliences/Sony/1.webp",
            brand: "Sony",
            name: "Sony BRAVIA 9 Series 215 cm (85 inches) 4K Ultra HD",
            stars: 5,
            price: "₹5,20,100",
        },
        {
            id: 11,
            image: "/products/Home Appliences/Sony/3.webp",
            brand: "Sony",
            name: "Sony New ULT Field 3 with Massive Bass| 24hr Playtime",
            stars: 5,
            price: "₹14,000",
        },
        {
            id: 12,
            image: "/products/Home Decore/3.webp",
            brand: "C&B",
            name: "Decorative Item For Your Home|Durable Design And Quality",
            stars: 5,
            price: "₹200",
        },
        {
            id: 13,
            image: "/products/Cutlery/Bone China/1.webp",
            brand: "Bone China",
            name: "Set of 6 Cups And Saucers|Best Quality",
            stars: 4,
            price: "₹600",
        },
        {
            id: 14,
            image: "/products/Electronics/Apple/2.webp",
            brand: "Apple",
            name: "iPhone 16 Pro Max 256 GB: 5G Black Titanium",
            stars: 5,
            price: "₹1,34,000",
        },
        {
            id: 15,
            image: "/products/Home Appliences/Daikin/1.png",
            brand: "Daikin",
            name: "Air Conditioner|2024 Model|1 Ton 4 Star",
            stars: 4,
            price: "₹28,000",
        },
        {
            id: 16,
            image: "/products/Home Decore/2.webp",
            brand: "C&B",
            name: "Decorative Item For Your Home|Durable Design And Quality",
            stars: 5,
            price: "₹400",
        },
        {
            id: 17,
            image: "/products/Cutlery/Rusabl/1.webp",
            brand: "Rusabl",
            name: "Set of Knife And Steel Chopping Board",
            stars: 3,
            price: "₹200",
        },
        {
            id: 18,
            image: "/products/Electronics/Samsung/2.webp",
            brand: "Samsung",
            name: "samrt Watch Samaung Fit 7|With Extra Bands",
            stars: 5,
            price: "₹21,400",
        },
        {
            id: 19,
            image: "/products/Clothing/H&M/1.avif",
            brand: "H&M",
            name: "Blue Denim Jeans|Premium Quality|Best Fit",
            stars: 5,
            price: "₹1,200",
        },
        {
            id: 20,
            image: "/products/Home Decore/1.webp",
            brand: "C&B",
            name: "Showpiece|Abstract Design|High-Quality Resin",
            stars: 5,
            price: "₹400",
        },
        {
            id: 21,
            image: "/products/Home Appliences/Sony/2.webp",
            brand: "Sony",
            name: "Sony PlayStation5 Gaming Console (Slim)",
            stars: 5,
            price: "₹54,000",
        },
        {
            id: 22,
            image: "/products/Cutlery/Bone China/2.webp",
            brand: "Bone China",
            name: "Porcelain Dinner Set|6 Pcs|White & Gold",
            stars: 5,
            price: "₹1,500",
        },
        {
            id: 23,
            image: "/products/Clothing/Addidas/2.webp",
            brand: "Adidas",
            name: "Adidas Running Shoes|Boost Technology",
            stars: 5,
            price: "₹5,000",
        },
        {
            id: 24,
            image: "/products/Home Decore/4.webp",
            brand: "C&B",
            name: "Decorative Item For Your Home|Durable Design And Quality",
            stars: 4,
            price: "₹900",
        },
        {
            id: 25,
            image: "/products/Cutlery/Bone China/3.webp",
            brand: "Bone China",
            name: "Tea Set|Elegant Floral Design",
            stars: 5,
            price: "₹800",
        },
        {
            id: 26,
            image: "/products/Stationery/Apsara/2.webp",
            brand: "Apsara",
            name: "Apsara 250 Writing Kit (Blue/White)",
            stars: 4,
            price: "₹250",
        },
        {
            id: 27,
            image: "/products/Electronics/Boat/2.webp",
            brand: "Boat",
            name: "boAt New Launch Storm Infinity Max, 20 Days Maximum Battery",
            stars: 4,
            price: "₹1,400",
        },
        {
            id: 28,
            image: "/products/Home Decore/5.webp",
            brand: "C&B",
            name: "Decorative Item For Your Home|Durable Design And Quality",
            stars: 3,
            price: "₹5,000",
        },
    ];
    
    // Filter the first few stationery products for display consistency
    const stationeryFeaturedProducts = featuredProducts.slice(0, 4);

    const renderStars = (numStars) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(<FontAwesomeIcon key={i} icon={faStar} color={i < numStars ? "gold" : "lightgray"} />);
        }
        return stars;
    };
    
    return (
        <div>
            <Header />
            <section id="exheader">
                <div className="w3-sidebar w3-bar-block" style={{display: 'none', zIndex: 5}} id="mySidebar">
                    <button className="w3-bar-item w3-button" style={{border: 'none'}} onClick={() => {}}>x</button>
                    <h2 style={{color: 'rgb(24, 15, 5)'}}>CATAGORIES</h2>
                    <Link to="#" className="w3-bar-item w3-button">Stationery</Link>
                    <Link to="#" className="w3-bar-item w3-button">Toys</Link>
                    <Link to="/electronics" className="w3-bar-item w3-button">Electronics</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Home Appliences</Link>
                    <Link to="#" className="w3-bar-item w3-button">C&B Products</Link>
                    <Link to="#" className="w3-bar-item w3-button">Home Decore</Link>
                    <Link to="#" className="w3-bar-item w3-button">Tools And Accesories</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <Link to="#" className="w3-bar-item w3-button">Clothing</Link>
                    <h2 style={{color: 'rgb(24, 15, 5)'}}>HELP & SETTINGS</h2>
                    <Link to="#" className="w3-bar-item w3-button">Your Account</Link>
                    <Link to="#" className="w3-bar-item w3-button">Customer Service</Link>
                </div>
                <div className="w3-overlay" onClick={() => {}} style={{cursor: 'pointer'}} id="myOverlay"></div>
                <button className="w3-button w3-xxlarge" onClick={() => {}}>&#9776;</button>
                <div className="w3-container"></div>
                <div>
                    <ul id="menu">
                        <li><Link to="#">TODAY'S DEAL</Link></li>
                        <li><Link to="#">SEASON SPECIAL</Link></li>
                        <li><Link to="#">GIFTS</Link></li>
                        <li><Link to="#">BLOG</Link></li>
                        <li><Link to="#">ABOUT</Link></li>
                    </ul>
                </div>
            </section>

            <section id="hero" style={{ marginBottom: '1px' }}>
                <div className="header-slider">
                    <a href="#" className="control_prev" onClick={prevHeroSlide}>&#10094;</a>
                    <a href="#" className="control_next" onClick={nextHeroSlide}>&#10095;</a>
                    <ul>
                        {heroImages.map((image, index) => (
                            <img
                                key={index}
                                style={{
                                    height: '700px',
                                    width: '100%',
                                    display: index === heroIndex ? 'block' : 'none'
                                }}
                                src={image}
                                className="header-imp2"
                                alt={`Slide ${index + 1}`}
                            />
                        ))}
                    </ul>
                </div>
                <div className="title">
                    <h4 style={{ fontSize: '40px', color: 'rgba(31, 105, 109, 0.851)' }}>Best Selling Stationery To Buy Now</h4>
                </div>
            </section>
            
            <section id="slider" style={{ padding: '0 40px', marginTop: '1px' }}>
                <div className="product-slider" style={{ margin: '10px 20px' }}>
                    <div className="slider-viewport">
                        <div className="products" style={stationeryContainerStyle}>
                            {stationerySliderImages.map((src, index) => (
                                <img key={index} src={src} alt="" />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            
            <section id="box">
                <div className="box-section">
                    <h4 className="text">Upcoming Stationery collections this year</h4>
                </div>
                <div className="c-img">
                    <img src="/products" className="bb" alt="" />
                    <img src="/images/Extras/b2.jpg" className="bb" alt="" />
                    <img src="/images/Extras/b3.jpg" className="bb" alt="" />
                    <img src="/images/Extras/b4.jpg" className="bb" alt="" />
                </div>
            </section>
            
            <section id="brand-name">
                <h4 className="text" style={{ fontSize: '30px' }}>Brands To Visit</h4>
                <div className="brand-img">
                    <Link to="/doms"><img src="/images/Box3/DomsLogo.png" alt="" /></Link>
                    <img src="/images/Box3/ApsaraLogo.jpg" alt="" />
                    <img src="/images/Box3/FaberCastellLogo.png" alt="" />
                    <img src="/images/Box3/CamelLogo.jpg" alt="" />
                </div>
            </section>
            
            <section id="sam-banner">
                <div className="banner">
                    <img src="/products/Stationery/Untitled_design_banner.png" className="img" alt="" />
                </div>
                <div className="banner-prod">
                    <img src="/products/Stationery/Doms/Doms1.png" alt="" />
                    <img src="/products/Stationery/Doms/Doms2.png" alt="" />
                    <img src="/products/Stationery/Doms/Doms3.png" alt="" />
                    <img src="/products/Stationery/Doms/Doms4.png" alt="" />
                    <img src="/products/Stationery/Doms/Doms5.png" alt="" />
                    <img src="/products/Stationery/Apsara/Apsara1.png" alt="" />
                    <img src="/products/Stationery/Apsara/Apsara2.png" alt="" />
                    <img src="/products/Stationery/Apsara/Apsara3.png" alt="" />
                </div>
            </section>
            
            <section id="products" className="section-p1">
                <h3 style={{ fontSize: '40px' }}>Featured Stationery Products</h3>
                <div className="pro-container">
                    {stationeryFeaturedProducts.map(product => (
                        <div className="pro" key={product.id}>
                            <Link to="/product"><img src={product.image} alt={product.name} /></Link>
                            <div className="decs">
                                <span>{product.brand}</span>
                                <h5>{product.name}</h5>
                                <div className="star">
                                    {renderStars(product.stars)} {/* Using renderStars helper */}
                                </div>
                                <h4>{product.price}</h4>
                            </div>
                            <Link to="#"><FontAwesomeIcon icon={faShoppingCart} className='cart' /></Link>
                        </div>
                    ))}
                </div>
            </section>
            
            <section id="banner-c" className="section-m1" style={{
                backgroundImage: 'url("/Products/Stationery/banner_bg.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '650px',
                maxWidth: '100%',
                marginLeft: '40px',
                marginRight: '40px',
                borderRadius: '100px'
            }}>
            </section>
            
            <section id="video-slider">
                <div className="container">
                    <div className="slider-section">
                        <div className="slideshow-container">
                            {slideshowImages.map((image, index) => (
                                <img 
                                    key={index} 
                                    className="slides" 
                                    src={image} 
                                    style={{ 
                                        width: '100%', 
                                        display: index === slideshowIndex ? 'block' : 'none' 
                                    }} 
                                    alt={`Slide ${index + 1}`} 
                                />
                            ))}
                            <a className="prev" onClick={prevSlideShow}>&#10094;</a>
                            <a className="next" onClick={nextSlideShow}>&#10095;</a>
                        </div>
                    </div>
                    <div className="center-text">
                        <h1 style={{ fontSize: '40px' }}>DOMS<br /><Link to="#"><img src="/images/Box1/2.png" className="logo1" alt="" /></Link><br /> CREATE YOUR <br /> MASTERPIECE </h1>
                    </div>
                    <div className="video-section">
                        <div className="custom-video-container">
                            {/* NOTE: You should replace /images/VIDEO2.mp4 with a stationery-related video */}
                            <video id="myVideo" src="/products/stationery/doms/video.mp4" ref={videoRef} autoPlay muted loop playsInline></video>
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
            
            <section id="banner-slider">
                <img src="/products/Stationery/banner_long_2.jpg" className="b-img" alt="" />
            </section>
            
            <section id="slider2" style={{ padding: '0 40px', marginTop: '1px' }}>
                <h3 style={{ margin: '10px 20px', fontSize: '25px', color: '#333' }}>Art & Craft Supplies</h3>
                <div className="product-slider" style={{ margin: '10px 20px' }}>
                    <div className="slider-viewport">
                        <div className="products" style={artSupplyContainerStyle}>
                            {artSupplySliderImages.map((src, index) => (
                                <img key={index} src={src} alt="" />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            
            <section>
                <img src="/products/Stationery/Best_of_Pens.png" className="offer" alt="" />
                <img src="/products/Stationery/Coloring_Essentials.png" className="offer" alt="" />
                <img src="/products/Stationery/Back_To_School.png" className="offer" alt="" />
                <img src="/products/Stationery/Craft_Kits.png" className="offer" alt="" />
            </section>
            
            <section id="products" className="section-p1">
                <h3 style={{ fontSize: '35px' }}>New Arrivals</h3>
                <h3 style={{ fontSize: '20px' }}>Doms & Apsara Products</h3>
                <div className="pro-container">
                    {/* Showing all products here to match original structure, but consider filtering this as well */}
                    {featuredProducts.slice(0, 10).map(product => ( 
                        <div className="pro" key={product.id}>
                            <Link to="/product"><img src={product.image} alt={product.name} /></Link>
                            <div className="decs">
                                <span>{product.brand}</span>
                                <h5>{product.name}</h5>
                                <div className="star">
                                    {renderStars(product.stars)}
                                </div>
                                <h4>{product.price}</h4>
                            </div>
                            <Link to="#"><FontAwesomeIcon icon={faShoppingCart} className='cart' /></Link>
                        </div>
                    ))}
                </div>
            </section>
            
            <section id="clr">
                <h4 style={{ color: '#181c00' }}>Shop By Color Range</h4>
                <div className="clr-p">
                    <img src="/products/Stationery/Color_Pens.png" alt="" />
                    <img src="/products/Stationery/Color_Pencils.png" alt="" />
                    <img src="/products/Stationery/Paint_Sets.png" alt="" />
                    <img src="/products/Stationery/Marker_Sets.png" alt="" />
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default StationeryPage;