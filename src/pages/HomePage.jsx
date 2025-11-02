import React, { useState, useEffect, useRef } from 'react'; // Added useEffect/useRef
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart, faSpinner } from '@fortawesome/free-solid-svg-icons'; // Added faSpinner
import ProductSlider from '../components/ProductSlider'; 
import VideoSlider from '../components/VideoSlider';
import { addToCart } from '../services/cartService';
import apiService from '../services/apiService'; // <-- NEW: Import apiService

// --- FIX: Page no longer receives 'products' or 'loading' ---
const HomePage = ({ user, onLogout, onSearch }) => {
    const navigate = useNavigate(); 

    // --- NEW: Internal state for homepage products ---
    const [homeProducts, setHomeProducts] = useState({});
    const [homeLoading, setHomeLoading] = useState(true);

    // --- NEW: useEffect to fetch homepage products ONCE ---
    useEffect(() => {
        const fetchHomeProducts = async () => {
            setHomeLoading(true);
            try {
                // Fetch ALL products, no search query
                const response = await apiService.get('/products');
                
                const productArray = Array.isArray(response.data) ? response.data : response.data.content;

                const productMap = productArray.reduce((acc, product) => {
                    acc[product.id] = {
                        ...product,
                        // Format data just like App.js did
                        price: `₹${product.price.toFixed(2)}`,
                        brand: product.brand ? product.brand.name : 'N/A',
                        category: product.category ? product.category.name : 'N/A',
                        stars: 5, // Default stars, you can change this
                        thumbnailImages: [product.imageUrl, product.imageUrl],
                        details: [product.description],
                        relatedProducts: [],
                    };
                    return acc;
                }, {});

                setHomeProducts(productMap);
                setHomeLoading(false);
            } catch (err) {
                console.error("Failed to fetch homepage products:", err);
                setHomeLoading(false);
            }
        };
        
        fetchHomeProducts();
    }, []); // Empty dependency array means this runs only once on mount

    // --- (Original hero slider logic is unchanged) ---
    const heroImages = [
        "/images/Hero/h1.png", "/images/Hero/h2.jpg", "/images/Hero/h3.jpg",
        "/images/Hero/h4.png", "/images/Hero/h5.jpg", "/images/Hero/h6.jpg"
    ];
    const [heroIndex, setHeroIndex] = useState(0);
    const heroSliderIntervalRef = useRef(null); // Use ref for interval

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
    
    // --- (Original product slider image arrays are unchanged) ---
    const productImages = [
        "/images/Slider/1.avif", "/images/Slider/2.avif", "/images/Slider/3.avif",
        "/images/Slider/4.avif", "/images/Slider/5.avif", "/images/Slider/6.webp",
        "/images/Slider/7.avif", "/images/Slider/8.avif", "/images/Slider/9.avif",
        "/images/Slider/10.avif", "/images/Slider/11.jpg", "/images/Slider/12.avif",
        "/images/Slider/13.avif", "/images/Slider/14.avif", "/images/Slider/15.webp",
        "/images/Slider/16.avif", "/images/Slider/17.webp", "/images/Slider/18.avif"
    ];
    const umbrellaImages = [
        "/products/Umbrella/1.webp", "/products/Umbrella/2.webp", "/products/Umbrella/3.webp",
        "/products/Umbrella/4.webp", "/products/Umbrella/5.webp", "/products/Umbrella/6.webp",
        "/products/Umbrella/7.webp", "/products/Umbrella/8.webp", "/products/Umbrella/9.webp",
        "/products/Umbrella/10.webp", "/products/Umbrella/11.webp", "/products/Umbrella/12.webp",
        "/products/Umbrella/13.webp", "/products/Umbrella/14.webp", "/products/Umbrella/15.webp",
        "/products/Umbrella/16.webp", "/products/Umbrella/17.webp", "/products/Umbrella/1.webp"
    ];

    const renderStars = (numStars) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(<FontAwesomeIcon key={i} icon={faStar} color={i < numStars ? "gold" : "lightgray"} />);
        }
        return stars;
    };
    
    // --- (handleAddToCart is unchanged) ---
    const handleAddToCart = async (productId) => {
        if (!user) {
            alert("Please log in to add items to your cart.");
            navigate('/login');
            return;
        }
        try {
            await addToCart(productId, 1);
            alert("Product added to cart!");
        } catch (err) {
            console.error("Failed to add to cart:", err);
            alert("Failed to add product to cart. Please try again.");
        }
    };

    // --- FIX: Use internal 'homeProducts' and 'homeLoading' state ---
    const productList = Object.values(homeProducts);
    
    // --- (Your custom curation logic is unchanged) ---
    const priorityProductNames = [
        "Decorative Item For Your Home|Durable Design And Quality", // This will match both items with this name
        "Home Decore Item 3",
        "Home Decore Item 4",
        "Home Decore Item 5"
    ];
    let priorityProducts = [];
    let otherFeaturedProducts = [];
    
    productList.forEach(p => {
        if (priorityProductNames.includes(p.name)) {
            priorityProducts.push(p);
        } else if (p.brand !== 'C&B') {
            otherFeaturedProducts.push(p);
        }
    });
    // This logic ensures 23 "other" products + 5 "priority" products
    const featuredProducts = [...otherFeaturedProducts.slice(0, 23), ...priorityProducts.slice(0, 5)];
    const newArrivals = productList
        .filter(p => p.brand === 'C&B' && !priorityProductNames.includes(p.name))
        .slice(0, 16);
    // --- End of curation logic ---

    return (
        <div>
            {/* Header still gets onSearch prop, so it can UPDATE App.js state */}
            <Header user={user} onLogout={onLogout} onSearch={onSearch} />

            {/* ... (Your hero slider JSX is unchanged) ... */}
            <section id="hero">
                 <div className="header-slider">
                    <a href="#" className="control_prev" onClick={prevHeroSlide}>&#10094;</a>
                    <a href="#" className="control_next" onClick={nextHeroSlide}>&#10095;</a>
                    <ul>
                        {heroImages.map((image, index) => (
                            <img
                                key={index}
                                style={{
                                    height: '500px',
                                    width: '100%',
                                    display: index === heroIndex ? 'block' : 'none'
                                }}
                                src={image}
                                className="header-imp"
                                alt={`Slide ${index + 1}`}
                            />
                        ))}
                    </ul>
                </div>
            </section>
            
            {/* ... (Your features boxes JSX is unchanged) ... */}
            <section id="features">
                <div className="fe-box header-box">
                    <div className="box-col">
                        <h6>STATIONERY BRANDS</h6>
                        <div className="brand-grid">
                        <Link to="/brand/Apsara"><img src="/images/Box1/1.png" alt="Apsara" /></Link>
                        <Link to="/brand/Doms"><img src="/images/Box1/2.png" alt="Doms" /></Link>
                        <Link to="/brand/Hauser"><img src="/images/Box1/3.png" alt="Hauser" /></Link>
                        <Link to="/brand/Faber-Castell"><img src="/images/Box1/4.png" alt="Faber-Castell" /></Link>   
                        </div>
                        <Link to="/stationary">Shop More</Link>
                    </div>
                    <div className="box-col">
                        <h6>TOYS BRANDS</h6>
                        <div className="brand-grid">
                            <Link to="/brand/Hot%20Wheels"><img src="/images/Box2/1.png" alt="Hot Wheels" /></Link>
                            <Link to="/brand/Hamleys"><img src="/images/Box2/2.png" alt="Hamleys" /></Link>
                            <Link to="/brand/Barbie"><img src="/images/Box2/3.png" alt="Barbie" /></Link>
                            <Link to="/brand/Disney"><img src="/images/Box2/4.png" alt="Disney" /></Link>
                        </div>
                        <Link to="/toys">Shop More</Link>
                    </div>
                    <div className="box-col">
                        <h6>ELECTRONICS BRANDS</h6>
                        <div className="brand-grid">
                            <Link to="/brand/Samsung"><img src="/images/Box3/1.png" alt="Samsung" /></Link>
                            <Link to="/brand/Noise"><img src="/images/Box3/2.jpg" alt="Noise" /></Link>
                            <Link to="/brand/Apple"><img src="/images/Box3/3.png" alt="Apple" /></Link>
                            <Link to="/brand/boAt"><img src="/images/Box3/4.jpg" alt="boAt" /></Link>
                        </div>
                        <Link to="/electronics">Shop More</Link>
                    </div>
                    <div className="box-col">
                        <h6>APPLIANCES BRANDS</h6>
                        <div className="brand-grid">
                            <Link to="/brand/Sony"><img src="/images/Box4/1.png" alt="Sony" /></Link>
                            <Link to="/brand/Daikin"><img src="/images/Box4/2.png" alt="Daikin" /></Link>
                            <Link to="/brand/Philips"><img src="/images/Box4/3.png" alt="Philips" /></Link>
                            <Link to="/brand/Haier"><img src="/images/Box4/4.png" alt="Haier" /></Link>   
                        </div>
                        <Link to="#">Shop More</Link>
                    </div>
                    <div className="box-col">
                        <h6>TOOLS AND ACCESSORIES</h6>
                        <div className="brand-grid">
                            <img src="/images/Box5/1.jpg" alt="" />
                            <img src="/images/Box5/2.jpg" alt="" />
                            <img src="/images/Box5/3.jpg" alt="" />
                            <img src="/images/Box5/4.jpg" alt="" />
                        </div>
                        <Link to="#">Shop More</Link>
                    </div>
                    <div className="box-col">
                        <h6>HOME APPLIANCES</h6>
                        <div className="brand-grid">
                            <img src="/images/Box6/1.jpg" alt="" />
                            <img src="/images/Box6/2.jpg" alt="" />
                            <img src="/images/Box6/3.jpg" alt="" />
                            <img src="/images/Box6/4.jpg" alt="" />
                        </div>
                        <Link to="#">Shop More</Link>
                    </div>
                    <div className="box-col">
                        <h6>C&B PRODUCTS</h6>
                        <div className="brand-grid">
                            <img src="/images/Box7/1.jpg" alt="" />
                            <img src="/images/Box7/2.jpg" alt="" />
                            <img src="/images/Box7/3.jpg" alt="" />
                            <img src="/images/Box7/4.jpg" alt="" />
                        </div>
                        <Link to="#">Shop More</Link>
                    </div>
                    <div className="box-col">
                        <h6>CLOTHING</h6>
                        <div className="brand-grid">
                            <img src="/images/Box8/1.png" alt="" />
                            <img src="/images/Box8/2.png" alt="" />
                            <img src="/images/Box8/3.png" alt="" />
                            <img src="/images/Box8/4.png" alt="" />
                        </div>
                        <Link to="#">Shop More</Link>
                    </div>
                </div>
            </section>
            
            {/* ... (Your product slider JSX is unchanged) ... */}
            <section id="slider">
                <h6 style={{fontSize: '15px'}}>Best Seller in Toys</h6>
                <ProductSlider images={productImages} />
            </section>
            
            {/* --- FIX: This section now uses 'homeLoading' --- */}
            <section id="products" className="section-p1">
                <h3 style={{fontSize: '40px'}}>Featured Products</h3>
                <div className="pro-container">
                    {homeLoading ? (
                        <div style={{ textAlign: 'center', padding: '100px', fontSize: '24px', width: '100%' }}>
                            <FontAwesomeIcon icon={faSpinner} spin size="2x" />
                            <p>Loading Products...</p>
                        </div>
                    ) : 
                    featuredProducts.map(product => (
                        <div className="pro" key={product.id}>
                            <Link to={`/product/${product.id}`}><img src={product.imageUrl} alt={product.name} /></Link>
                            <div className="decs">
                                <span>{product.brand}</span>
                                <h5>{product.name}</h5>
                                <div className="star">
                                    {renderStars(product.stars || 5)}
                                </div>
                                <h4>{product.price}</h4>
                            </div>
                            <Link to="#" onClick={(e) => { e.preventDefault(); handleAddToCart(product.id); }}>
                                <FontAwesomeIcon icon={faShoppingCart} className='cart' />
                            </Link>
                        </div>
                    ))}
                    {!homeLoading && featuredProducts.length === 0 && (
                        <p>No featured products found.</p>
                    )}
                </div>
            </section>

            {/* ... (Your banner/video sections are unchanged) ... */}
            <section id="banner" className="section-m1" style={{backgroundImage: 'url("/images/Extras/2.png")'}}>
                <h3>Exclusive Sale</h3>
                <h3 style={{fontSize: '40px'}}>Up To <span>70% Off</span> On Books</h3>
                <button className="normal">Explore More</button>
            </section>
            <VideoSlider />

            {/* --- FIX: This section now uses 'homeLoading' --- */}
            <section id="products" className="section-p1">
                <h3 style={{fontSize: '35px'}}>New Arrivals</h3>
                <h3 style={{fontSize: '20px'}}>C&B Products</h3>
                <div className="pro-container">
                    {homeLoading ? (
                         <div style={{ textAlign: 'center', padding: '100px', fontSize: '24px', width: '100%' }}>
                            <FontAwesomeIcon icon={faSpinner} spin size="2x" />
                        </div>
                    ) :
                    newArrivals.map(product => (
                        <div className="pro" key={product.id}>
                            <Link to={`/product/${product.id}`}><img src={product.imageUrl} alt={product.name} /></Link>
                            <div className="decs">
                                <span>{product.brand}</span>
                                <h5>{product.name}</h5>
                                <div className="star">
                                    {renderStars(product.stars || 5)}
                                </div>
                                <h4>{product.price}</h4>
                            </div>
                            <Link to="#" onClick={(e) => { e.preventDefault(); handleAddToCart(product.id); }}>
                                <FontAwesomeIcon icon={faShoppingCart} className='cart' />
                            </Link>
                        </div>
                    ))}
                    {!homeLoading && newArrivals.length === 0 && (
                        <p>No C&B products found.</p>
                    )}
                </div>
            </section>
            
            {/* ... (Rest of your page is unchanged) ... */}
            <section id="sm-banner" className="section-p1">
                <div className="banner-box" style={{backgroundImage: 'url("/images/Extras/5.jpg")'}}>
                    <h2 style={{fontSize: '15px'}}>Crazy Deals</h2>
                    <h3 style={{fontSize: '25px'}}>Buy 1 Get 1 Free</h3>
                    <span>On C&B Products</span>
                    <button className="white">Learn More.
</button>
                </div>
                <div className="banner-box banner-box2" style={{backgroundImage: 'url("/images/Extras/6.webp")'}}>
                    <h3 style={{fontSize: '25px'}}>Upcoming Season</h3>
                    <span>C&B Products</span>
                    <button className="white">Collection</button>
                </div>
            </section>
            <section id="slider2">
                <h6 style={{fontSize: '15px'}}>Best Seller in Umbrella</h6>
                <ProductSlider images={umbrellaImages} />
            </section>
            <Footer />
        </div>
    );
};

export default HomePage;

