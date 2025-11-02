import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart } from '@fortawesome/free-solid-svg-icons';

const ElectronicsPage = ({user, onLogout, onSearch}) => {
    // Logic for Hero Slider
    const heroImages = [
        "/images/Hero/h7.jpg", "/images/Hero/h8.gif", "/images/Hero/h9.gif",
        "/images/Hero/h11.png", "/images/Hero/Untitled design.png", "/images/Hero/Untitled design (1).png"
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
    const electronicsSliderImages = [
        "/products/Electronics/1.jpg", "/products/Electronics/2.jpg", "/products/Electronics/3.jpg",
        "/products/Electronics/4.jpg", "/products/Electronics/5.jpg", "/products/Electronics/6.jpg",
        "/products/Electronics/7.jpg", "/products/Electronics/8.jpg", "/products/Electronics/9.jpg",
        "/products/Electronics/10.jpg", "/products/Electronics/11.jpeg", "/products/Electronics/12.jpeg",
        "/products/Electronics/13.jpeg", "/products/Electronics/14.jpeg", "/products/Electronics/15.webp",
        "/products/Electronics/16.webp", "/products/Electronics/17.jpg", "/products/Electronics/18.jpg"
    ];
    const accessoriesSliderImages = [
        "/products/Electronics/m1.png", "/products/Electronics/m2.png", "/products/Electronics/m3.png",
        "/products/Electronics/m4.png", "/products/Electronics/m5.png", "/products/Electronics/m6.png",
        "/products/Electronics/m7.png", "/products/Electronics/m8.jpg", "/products/Electronics/m9.png",
        "/products/Electronics/m10.png", "/products/Electronics/m11.jpg", "/products/Electronics/m12.jpg",
        "/products/Electronics/m13.jpg", "/products/Electronics/m14.jpg", "/products/Electronics/m15.gif",
        "/products/Electronics/m16.jpg", "/products/Electronics/m17.jpg", "/products/Electronics/m18.jpg"
    ];

    // Logic for Product Sliders
    const [electronicsSlideIndex, setElectronicsSlideIndex] = useState(0);
    const [accessoriesSlideIndex, setAccessoriesSlideIndex] = useState(0);
    const visibleImages = 6;

    useEffect(() => {
        const interval = setInterval(() => {
            setElectronicsSlideIndex(prevIndex => {
                const maxIndex = electronicsSliderImages.length - visibleImages;
                return prevIndex >= maxIndex ? 0 : prevIndex + 1;
            });
        }, 2000);
        return () => clearInterval(interval);
    }, [electronicsSliderImages.length, visibleImages]);

    useEffect(() => {
        const interval = setInterval(() => {
            setAccessoriesSlideIndex(prevIndex => {
                const maxIndex = accessoriesSliderImages.length - visibleImages;
                return prevIndex >= maxIndex ? 0 : prevIndex + 1;
            });
        }, 2000);
        return () => clearInterval(interval);
    }, [accessoriesSliderImages.length, visibleImages]);

    const electronicsContainerStyle = {
        transform: `translateX(-${(100 / electronicsSliderImages.length) * electronicsSlideIndex}%)`,
        width: `${(96 / visibleImages) * electronicsSliderImages.length}%`,
        transition: 'transform 0.5s'
    };
    
    const accessoriesContainerStyle = {
        transform: `translateX(-${(100 / accessoriesSliderImages.length) * accessoriesSlideIndex}%)`,
        width: `${(96 / visibleImages) * accessoriesSliderImages.length}%`,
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
            brand: "Doms",
            name: "Doms Smart Kit|Combination of 12 Stationery Items",
            stars: 5,
            price: "₹400",
        },
        {
            id: 20,
            image: "/products/Home Decore/1.webp",
            brand: "Doms",
            name: "Doms Smart Kit|Combination of 12 Stationery Items",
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
            brand: "Doms",
            name: "Doms Smart Kit|Combination of 12 Stationery Items",
            stars: 5,
            price: "₹400",
        },
        {
            id: 23,
            image: "/products/Clothing/Addidas/2.webp",
            brand: "Doms",
            name: "Doms Smart Kit|Combination of 12 Stationery Items",
            stars: 5,
            price: "₹400",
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
            brand: "Doms",
            name: "Doms Smart Kit|Combination of 12 Stationery Items",
            stars: 5,
            price: "₹400",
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

    const renderStars = (numStars) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(<FontAwesomeIcon key={i} icon={faStar} color={i < numStars ? "gold" : "lightgray"} />);
        }
        return stars;
    };
    
    return (
        <div>
             <Header user={user} onLogout={onLogout} onSearch={onSearch} />
            {/* <section id="exheader">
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
            </section> */}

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
                    <h4 style={{ fontSize: '40px', color: 'rgba(31, 105, 109, 0.851)' }}>Best Selling Headphones To Buy Now</h4>
                </div>
            </section>
            
            <section id="slider" style={{ padding: '0 40px', marginTop: '1px' }}>
                <div className="product-slider" style={{ margin: '10px 20px' }}>
                    <div className="slider-viewport">
                        <div className="products" style={electronicsContainerStyle}>
                            {electronicsSliderImages.map((src, index) => (
                                <img key={index} src={src} alt="" />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            
            <section id="box">
                <div className="box-section">
                    <h4 className="text">Upcoming launches this festive season</h4>
                </div>
                <div className="c-img">
                    <img src="/images/Extras/b1.jpg" className="bb" alt="" />
                    <img src="/images/Extras/b2.jpg" className="bb" alt="" />
                    <img src="/images/Extras/b3.jpg" className="bb" alt="" />
                    <img src="/images/Extras/b4.jpg" className="bb" alt="" />
                </div>
            </section>
            
            <section id="brand-name">
                <h4 className="text" style={{ fontSize: '30px' }}>Brands To Visit</h4>
                <div className="brand-img">
                    <Link to="/brand/samsung"><img src="/images/Box3/1.png" alt="" /></Link>
                    <img src="/images/Box3/2.jpg" alt="" />
                    <img src="/images/Box3/3.png" alt="" />
                    <img src="/images/Box3/4.jpg" alt="" />
                </div>
            </section>
            
            <section id="sam-banner">
                <div className="banner">
                    <img src="/products/Electronics/Untitled design.png" className="img" alt="" />
                </div>
                <div className="banner-prod">
                    <img src="/products/Electronics/Samsung/1.png"className="img" alt="" />
                    <img src="/products/Electronics/Samsung/2.png"className="img" alt="" />
                    <img src="/products/Electronics/Samsung/3.png"className="img" alt="" />
                    <img src="/products/Electronics/Samsung/4.png"className="img" alt="" />
                    <img src="/products/Electronics/Samsung/5.png"className="img" alt="" />
                    <img src="/products/Electronics/Samsung/6.png"className="img" alt="" />
                    <img src="/products/Electronics/Samsung/7.png"className="img"alt="" />
                    <img src="/products/Electronics/Samsung/8.png"className="img" alt="" />
                </div>
            </section>
            
            <section id="products" className="section-p1">
                <h3 style={{ fontSize: '40px' }}>Featured Products</h3>
                <div className="pro-container">
                    {featuredProducts.map(product => (
                        <div className="pro" key={product.id}>
                            <Link to="/product"><img src={product.image} alt={product.name} /></Link>
                            <div className="decs">
                                <span>{product.brand}</span>
                                <h5>{product.name}</h5>
                                <div className="star">
                                    {[...Array(product.stars)].map((_, i) => (
                                        <FontAwesomeIcon key={i} icon={faStar} />
                                    ))}
                                </div>
                                <h4>{product.price}</h4>
                            </div>
                            <Link to="#"><FontAwesomeIcon icon={faShoppingCart} className='cart' /></Link>
                        </div>
                    ))}
                </div>
            </section>
            
            <section id="banner-c" className="section-m1" style={{
                backgroundImage: 'url("/Products/Electronics/3.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '650px',
                maxWidth: '100%',
                marginLeft: '40px',
                marginRight: '40px',
                borderRadius: '101px'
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
                        <h1 style={{ fontSize: '40px' }}>SAMSUNG<br /><Link to="#"><img src="/images/Box3/1.png" className="logo1" alt="" /></Link><br /> INSPIRE THE <br /> WORLD </h1>
                    </div>
                    <div className="video-section">
                        <div className="custom-video-container">
                            <video id="myVideo" src="/images/VIDEO2.mp4" ref={videoRef} autoPlay muted loop playsInline></video>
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
                <img src="/products/Electronics/1500x300._CB632302226_.jpg" className="b-img" alt="" />
            </section>
            
            <section id="slider2" style={{ padding: '0 40px', marginTop: '1px' }}>
                <div className="product-slider" style={{ margin: '10px 20px' }}>
                    <div className="slider-viewport">
                        <div className="products" style={accessoriesContainerStyle}>
                            {accessoriesSliderImages.map((src, index) => (
                                <img key={index} src={src} alt="" />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            
            <section>
                <img src="/products/Electronics/50._CB583200928_.png" className="offer" alt="" />
                <img src="/products/Electronics/wfh._CB583200928_.png" className="offer" alt="" />
                <img src="/products/Electronics/sdd._CB583200928_.png" className="offer" alt="" />
                <img src="/products/Electronics/199._CB583200928_.png" className="offer" alt="" />
            </section>
            
            <section id="products" className="section-p1">
                <h3 style={{ fontSize: '35px' }}>New Arrivals</h3>
                <h3 style={{ fontSize: '20px' }}>C&B Products</h3>
                <div className="pro-container">
                    {featuredProducts.map(product => (
                        <div className="pro" key={product.id}>
                            <Link to="/product"><img src={product.image} alt={product.name} /></Link>
                            <div className="decs">
                                <span>{product.brand}</span>
                                <h5>{product.name}</h5>
                                <div className="star">
                                    {[...Array(product.stars)].map((_, i) => (
                                        <FontAwesomeIcon key={i} icon={faStar} />
                                    ))}
                                </div>
                                <h4>{product.price}</h4>
                            </div>
                            <Link to="#"><FontAwesomeIcon icon={faShoppingCart} className='cart' /></Link>
                        </div>
                    ))}
                </div>
            </section>
            
            <section id="clr">
                <h4 style={{ color: '#181c00' }}>Shop By Color</h4>
                <div className="clr-p">
                    <img src="/products/Electronics/Beautiful_Blues.png" alt="" />
                    <img src="/products/Electronics/red.png" alt="" />
                    <img src="/products/Electronics/White.png" alt="" />
                    <img src="/products/Electronics/Green.png" alt="" />
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default ElectronicsPage;