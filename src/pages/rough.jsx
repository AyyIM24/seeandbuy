import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart } from '@fortawesome/free-solid-svg-icons';


const ProductCard = ({ product }) => {
    const renderStars = (numStars) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {

            stars.push(<FontAwesomeIcon key={i} icon={faStar} color={i < numStars ? "gold" : "lightgray"} />);
        }
        return stars;
    };

    return (

        <div className="pro">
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
    );
};


const ToysPage = () => {
    const heroImages = [
        "/images/Hero/t1.avif", "/images/Hero/t2.avif", "/images/Hero/t3.avif",
         "/images/Hero/t4.avif","/images/Hero/t5.avif", "/images/Hero/t6.avif"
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

    // Data for the Product Sliders - NOW STRUCTURED
    const toysSliderProducts = [
        { id: 'ts1', image: "/products/Toys/hamleys/l1.avif", brand: "LEGO", name: "Classic Bricks Set", stars: 5, price: "₹1,999" },
        { id: 'ts2', image: "/products/Toys/hamleys/l2.avif", brand: "Hamleys", name: "Remote Control Car", stars: 4, price: "₹2,499" },
        { id: 'ts3', image: "/products/Toys/hamleys/l3.avif", brand: "Fisher-Price", name: "Baby Activity Gym", stars: 5, price: "₹1,299" },
        { id: 'ts4', image: "/products/Toys/hamleys/l4.avif", brand: "Barbie", name: "Dreamhouse Dollhouse", stars: 5, price: "₹5,999" },
        { id: 'ts5', image: "/products/Toys/hamleys/l5.avif", brand: "Hot Wheels", name: "Track Set", stars: 4, price: "₹1,499" },
        { id: 'ts6', image: "/products/Toys/hamleys/l6.avif", brand: "Nerf", name: "Elite Blaster", stars: 5, price: "₹2,199" },
        { id: 'ts7', image: "/products/Toys/hamleys/l7.avif", brand: "Play-Doh", name: "Creative Set", stars: 4, price: "₹799" },
        { id: 'ts8', image: "/products/Toys/hamleys/l8.avif", brand: "Transformers", name: "Action Figure", stars: 5, price: "₹1,499" },
        { id: 'ts9', image: "/products/Toys/hamleys/l9.avif", brand: "LEGO", name: "Star Wars Set", stars: 5, price: "₹3,999" },
        { id: 'ts10', image: "/products/Toys/hamleys/l10.avif", brand: "Fisher-Price", name: "Learning Laptop", stars: 4, price: "₹2,299" },
        { id: 'ts11', image: "/products/Toys/hamleys/l11.avif", brand: "Barbie", name: "Fashion Doll", stars: 5, price: "₹1,199" },
        { id: 'ts12', image: "/products/Toys/hamleys/l12.avif", brand: "Hot Wheels", name: "Car Pack", stars: 4, price: "₹999" },
        { id: 'ts13', image: "/products/Toys/hamleys/l13.avif", brand: "Nerf", name: "Mega Blaster", stars: 5, price: "₹2,499" },
        { id: 'ts14', image: "/products/Toys/hamleys/l14.avif", brand: "Play-Doh", name: "Fun Factory Set", stars: 4, price: "₹899" },
        { id: 'ts15', image: "/products/Toys/hamleys/l15.avif", brand: "Transformers", name: "Deluxe Figure", stars: 5, price: "₹1,799" },
        { id: 'ts16', image: "/products/Toys/hamleys/l16.avif", brand: "LEGO", name: "City Set", stars: 5, price: "₹2,999" },
        { id: 'ts17', image: "/products/Toys/hamleys/l17.avif", brand: "Fisher-Price", name: "Rock-a-Stack", stars: 4, price: "₹1,099" },
        { id: 'ts18', image: "/products/Toys/hamleys/l18.avif", brand: "Barbie", name: "Convertible Car", stars: 5, price: "₹3,499" },
    ];

    const toysSliderProducts2 = [
        { id: 'ts19', image: "/products/Toys/hamleys/l1.avif", brand: "Hot Wheels", name: "Stunt Track Builder", stars: 5, price: "₹1,999" },
        { id: 'ts20', image: "/products/Toys/hamleys/l2.avif", brand: "Hot Wheels", name: "Remote Control Monster", stars: 4, price: "₹2,499" },
        { id: 'ts21', image: "/products/Toys/hamleys/l3.avif", brand: "Hot Wheels", name: "Car Launcher", stars: 5, price: "₹1,299" },
        { id: 'ts22', image: "/products/Toys/hamleys/l4.avif", brand: "Hot Wheels", name: "Ultimate Garage", stars: 5, price: "₹5,999" },
        { id: 'ts23', image: "/products/Toys/hamleys/l5.avif", brand: "Hot Wheels", name: "Track Set", stars: 4, price: "₹1,499" },
        { id: 'ts24', image: "/products/Toys/hamleys/l6.avif", brand: "Hot Wheels", name: "Race Car", stars: 5, price: "₹2,199" },
        { id: 'ts25', image: "/products/Toys/hamleys/l7.avif", brand: "Hot Wheels", name: "City Playset", stars: 4, price: "₹799" },
        { id: 'ts26', image: "/products/Toys/hamleys/l8.avif", brand: "Hot Wheels", name: "Super Loop Chase", stars: 5, price: "₹1,499" },
        { id: 'ts27', image: "/products/Toys/hamleys/l9.avif", brand: "Hot Wheels", name: "Track Builder", stars: 5, price: "₹3,999" },
        { id: 'ts28', image: "/products/Toys/hamleys/l10.avif", brand: "Hot Wheels", name: "Car Carrier", stars: 4, price: "₹2,299" },
        { id: 'ts29', image: "/products/Toys/hamleys/l11.avif", brand: "Hot Wheels", name: "Gift Pack", stars: 5, price: "₹1,199" },
        { id: 'ts30', image: "/products/Toys/hamleys/l12.avif", brand: "Hot Wheels", name: "Car Pack", stars: 4, price: "₹999" },
        { id: 'ts31', image: "/products/Toys/hamleys/l13.avif", brand: "Hot Wheels", name: "Mega Track", stars: 5, price: "₹2,499" },
        { id: 'ts32', image: "/products/Toys/hamleys/l14.avif", brand: "Hot Wheels", name: "Crash Set", stars: 4, price: "₹899" },
        { id: 'ts33', image: "/products/Toys/hamleys/l15.avif", brand: "Hot Wheels", name: "Figure 8 Loop", stars: 5, price: "₹1,799" },
        { id: 'ts34', image: "/products/Toys/hamleys/l16.avif", brand: "Hot Wheels", name: "City Set", stars: 5, price: "₹2,999" },
        { id: 'ts35', image: "/products/Toys/hamleys/l17.avif", brand: "Hot Wheels", name: "Rocket Launch", stars: 4, price: "₹1,099" },
        { id: 'ts36', image: "/products/Toys/hamleys/l18.avif", brand: "Hot Wheels", name: "Convertible Track", stars: 5, price: "₹3,499" },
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
    const [toysSlideIndex, setToysSlideIndex] = useState(0);
    const [accessoriesSlideIndex, setAccessoriesSlideIndex] = useState(0);
    const visibleImages = 6;
    
    const toysSliderLength = toysSliderProducts.length;
    const toysSlider2Length = toysSliderProducts2.length;
    const accessoriesSliderLength = accessoriesSliderImages.length;


    // Update the interval to use the new structured array length
    useEffect(() => {
        const interval = setInterval(() => {
            setToysSlideIndex(prevIndex => {
                const maxIndex = toysSliderLength - visibleImages;
                const actualMaxIndex = Math.max(0, maxIndex); 
                return prevIndex >= actualMaxIndex ? 0 : prevIndex + 1;
            });
        }, 2000);
        return () => clearInterval(interval);
    }, [toysSliderLength, visibleImages]);

    useEffect(() => {
        const interval = setInterval(() => {
            setAccessoriesSlideIndex(prevIndex => {
                const maxIndex = accessoriesSliderImages.length - visibleImages;
                return prevIndex >= maxIndex ? 0 : prevIndex + 1;
            });
        }, 2000);
        return () => clearInterval(interval);
    }, [accessoriesSliderImages.length, visibleImages]);

    // Update styles to use the correct array length for width calculation
    const toysContainerStyle = {
        transform: `translateX(-${(100 / toysSliderLength) * toysSlideIndex}%)`,
        // FIX: The width must be (Total Items / Visible Items) * 100%. 
        // This correctly sets the width to 300% (18/6 = 3) when you have 18 items.
        width: `${(toysSliderLength / visibleImages) * 100}%`, 
        transition: 'transform 0.5s',
        display: 'flex', 
        flexDirection: 'row',
        flexWrap: 'nowrap',
    };
    
    // Style for the second slider, using the second product array's length
    const toysContainerStyle2 = { 
        transform: `translateX(-${(100 / toysSlider2Length) * toysSlideIndex}%)`,
        // FIX: The width must be (Total Items / Visible Items) * 100%.
        width: `${(toysSlider2Length / visibleImages) * 100}%`,
        transition: 'transform 0.5s',
        display: 'flex', 
        flexDirection: 'row',
        flexWrap: 'nowrap',
    }
    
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
            <Header />
            {/* <section id="exheader">...</section> */}

            <section id="hero"
             style={{
                backgroundColor:'rgba(114, 215, 241, 0.54)',
                height:'600px',marginTop:'50px',
                borderRadius:'70px',width:'auto',
                marginLeft:'20px',marginRight:'20px',
                boxShadow:'rgba(87,107, 107,0.936) 0px 5px 15px',position: 'relative'}}> 
                <div className="header-slider">
                    <a href="#" className="control_prev" onClick={prevHeroSlide}style={{ top: '50%', transform: 'translateY(-50%)', left: '0' }}>&#10094;</a>
                    <a href="#" className="control_next" onClick={nextHeroSlide}style={{ top: '50%', transform: 'translateY(-50%)', right: '0' }}>&#10095;</a>
                    <ul>
                        {heroImages.map((image, index) => (
                            <img
                                key={index}
                                style={{
                                    borderRadius:'30px',
                                    height: '700px',
                                    width: '100%',
                                    marginTop: '40px',
                                    marginLeft: '40px',
                                    marginRight: '40px',
                                    marginBottom: '40px',
                                    display: index === heroIndex ? 'block' : 'none'
                                }}
                                src={image}
                                className="header-imp2"
                                alt={`Slide ${index + 1}`}
                            />
                        ))}
                    </ul>
                </div>

            </section>

                <div className="title">
                    <h4 style={{ fontSize: '30px', color: 'rgba(31, 105, 109, 0.851)' }}>Build the Joy This Diwali with LEGO at Upto 40% OFF!</h4>
                </div>
            
  
            <section id="slider" style={{ padding: '0 40px', marginTop: '1px' }}>
                <div className="product-slider" style={{ margin: '10px 20px' }}>
                    <div className="slider-viewport">
                        <div className="products" style={toysContainerStyle}>
                
                            {toysSliderProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>.
                    
                <div className="title">
                    <h4 style={{ fontSize: '30px', color: 'rgba(31, 105, 109, 0.851)',marginTop:'-10px' }}>Gift the thrill of speed this Diwali with Hot Wheels</h4>
                </div>

            <section id="slider" style={{ padding: '0 40px', marginTop: '1px' }}>
                <div className="product-slider" style={{ margin: '10px 20px' }}>
                    <div className="slider-viewport">
                        <div className="products" style={toysContainerStyle2}>
                
                            {toysSliderProducts2.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            
      
            
            {/* <section id="products" className="section-p1">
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
            </section> */}
            
            <div className="center-text" style={{
                backgroundColor:'rgb(255, 245, 252)',
                width:'400px',
                height:'580px',
                borderRadius:'30px',
                marginTop:'50px',
                marginLeft:'20px',
                marginBottom:'-570px',
                boxShadow:'rgba(87, 107, 107, 0.936) 0px 5px 15px',
                position:'relative',
                zIndex:'1000',
                padding:'20px'
}} >
            <Link to="#"><img src="/images/Box3/b1.avif" className="logo1" style={{height:'70px',width:'70px',margin:'0 160px'}} alt="" /></Link>
                        <h1 style={{ fontSize: '30px',textAlign:'left',color:'#550022c5' }}>
                        Discover endless storytelling with Barbie® Dreamhouse™ </h1>
                        <br /><br />
                         <h1 style={{fontSize:'20px',textAlign:'left',color:'#55002265'}}  >Kids can host their ultimate party with the Barbie® Dreamhouse™ an iconic doll house with 75+ storytelling pieces. With this luxury playset, they’ll never run out of stories to tell!</h1>
                        <button>BUY NOW</button>
                    </div>
            
            <section id="video-slider">
                <div className="container" style={{height:'600px',backgroundColor:'transparent',boxShadow:'none'}}>
                 
                    
                    <div className="video-section" style={{
                            height: '500px',
                             width: '100px',
                       
                    }} >
                        <div className="custom-video-container" style={{
                            marginLeft:'480px',
                            marginTop:'100px',
                        }}>
                               <div className="custom-controls" >
                                <button id="playBtn" className="control-btn" style={{width:'45px',height:'45px',fontSize:'30px',backgroundColor:'#55002265'}} onClick={togglePlay}>
                                    <span id="playIcon" style={{display: isPlaying ? 'none' : 'inline'}}>&#9654;</span>
                                    <span id="pauseIcon" style={{display: isPlaying ? 'inline' : 'none'}}>&#10073;&#10073;</span>
                                </button>
                                <button id="muteBtn" className="control-btn" style={{width:'45px',height:'45px',fontSize:'30px',backgroundColor:'#55002265'}} onClick={toggleMute}>
                                    <span id="muteIcon" style={{display: isMuted ? 'inline' : 'none'}}>&#128263;</span>
                                    <span id="unmuteIcon" style={{display: isMuted ? 'none' : 'inline'}}>&#128266;</span>
                                </button>
                            </div>
                        </div>
                            <div>
                            <video id="myVideo" style={{height:'600px',width:'1100px',marginLeft:'-165px',
                                borderRadius:'50px',paddingBottom:'-150px'
                            }}  src="/products/Toys/barbie/v1.mp4" ref={videoRef} autoPlay muted loop playsInline></video>
                            </div>
                        
                    </div>
                </div>
            </section>
            
             <section id="slider" style={{ padding: '0 40px', marginTop: '1px' }}>
                <div className="product-slider" style={{ margin: '10px 20px' }}>
                    <div className="slider-viewport">
                        <div className="products" style={toysContainerStyle2}>
                
                            {toysSliderProducts2.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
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

export default ToysPage;