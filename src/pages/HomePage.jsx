import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import ProductSlider from '../components/ProductSlider'; 
import VideoSlider from '../components/VideoSlider';

// The hardcoded arrays are used here to ensure the page renders correctly 
// but the functional search will rely on the `products` prop from App.js.
const FEATURED_PRODUCTS = [
    { id: 'doms-smart-kit', name: 'Doms Smart Kit|Combination of 12 Stationery Items', price: '₹400', image: '/products/Stationery/Doms/1.png', brand: 'Doms', stars: 5 },
    { id: 'apsara-my-kit', name: 'Apsara My Kit|Contains 18 Stationery Items', price: '₹200', image: '/products/Stationery/Apsara/1.webp', brand: 'Apsara', stars: 5 },
    { id: 'doms-pencil-box', name: 'Doms Pencil Box Set | Scale | Fancy Eraser', price: '₹80', image: '/products/Stationery/Doms/2.webp', brand: 'Doms', stars: 4 },
    { id: 'faber-castell-acrylic', name: 'Faber-Castell Student Acrylic 9 ml Set of 24 (Red)', price: '₹300', image: '/products/Stationery/Faber-Castell/1.webp', brand: 'Faber-Castell', stars: 5 },
    { id: 'black-cargo-pants', name: 'Black Cargo|Soft Best Quality Multiple Pockets', price: '₹800', image: '/products/Clothing/Being Human/1.webp', brand: 'Being Human', stars: 5 },
    { id: 'h-m-polo-tshirt', name: 'T-Shirt|Green Lining|Best In Polo T-Shirt', price: '₹1,100', image: '/products/Clothing/Addidas/1.webp', brand: 'H&M', stars: 3 },
    { id: 's24-ultra', name: 'Samsung Galaxy S24 Ultra 5G with Galaxy AI (Titanium Gray)', price: '₹94,000', image: '/products/Electronics/Samsung/1.webp', brand: 'Samsung', stars: 5 },
    { id: 'macbook-air-2025', name: 'Apple 2025 MacBook Air (13-inch, 256GB) - Midnight', price: '₹93,000', image: '/products/Electronics/Apple/1.webp', brand: 'Apple', stars: 5 },
    { id: 'philips-one-blade', name: 'Philips One Blade Face Hybrid Trimmer & Shaver For Men', price: '₹1,800', image: '/products/Home Appliences/Phillips/1.webp', brand: 'Phillips', stars: 4 },
    { id: 'sony-bravia-9', name: 'Sony BRAVIA 9 Series 215 cm (85 inches) 4K Ultra HD', price: '₹5,20,100', image: '/products/Home Appliences/Sony/1.webp', brand: 'Sony', stars: 5 },
    { id: 'sony-ult-field-3', name: 'Sony New ULT Field 3 with Massive Bass| 24hr Playtime', price: '₹14,000', image: '/products/Home Appliences/Sony/3.webp', brand: 'Sony', stars: 5 },
    { id: 'home-decore-item-3', name: 'Decorative Item For Your Home|Durable Design And Quality', price: '₹200', image: '/products/Home Decore/3.webp', brand: 'C&B', stars: 5 },
    { id: 'bone-china-cups', name: 'Set of 6 Cups And Saucers|Best Quality', price: '₹600', image: '/products/Cutlery/Bone China/1.webp', brand: 'Bone China', stars: 4 },
    { id: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max 256 GB: 5G Black Titanium', price: '₹1,34,000', image: '/products/Electronics/Apple/2.webp', brand: 'Apple', stars: 5 },
    { id: 'daikin-ac-1ton', name: 'Air Conditioner|2024 Model|1 Ton 4 Star', price: '₹28,000', image: '/products/Home Appliences/Daikin/1.png', brand: 'Daikin', stars: 4 },
    { id: 'home-decore-item-2', name: 'Decorative Item For Your Home|Durable Design And Quality', price: '₹400', image: '/products/Home Decore/2.webp', brand: 'C&B', stars: 5 },
    { id: 'rusabl-knife-set', name: 'Set of Knife And Steel Chopping Board', price: '₹200', image: '/products/Cutlery/Rusabl/1.webp', brand: 'Rusabl', stars: 3 },
    { id: 'samsung-fit-7', name: 'Smart Watch Samsung Fit 7|With Extra Bands', price: '₹21,400', image: '/products/Electronics/Samsung/2.webp', brand: 'Samsung', stars: 5 },
    { id: 'clothing-h-m-2', name: 'Clothing Item H&M', price: '₹400', image: '/products/Clothing/H&M/1.avif', brand: 'H&M', stars: 5 },
    { id: 'home-decore-item-1', name: 'Home Decore Item 3', price: '₹400', image: '/products/Home Decore/1.webp', brand: 'C&B', stars: 5 },
    { id: 'sony-ps5', name: 'Sony PlayStation5 Gaming Console (Slim)', price: '₹54,000', image: '/products/Home Appliences/Sony/2.webp', brand: 'Sony', stars: 5 },
    { id: 'cutlery-china-2', name: 'Bone China Item 2', price: '₹400', image: '/products/Cutlery/Bone China/2.webp', brand: 'Bone China', stars: 5 },
    { id: 'clothing-adidas-2', name: 'Adidas Clothing Item', price: '₹400', image: '/products/Clothing/Addidas/2.webp', brand: 'Adidas', stars: 5 },
    { id: 'home-decore-item-4', name: 'Home Decore Item 4', price: '₹900', image: '/products/Home Decore/4.webp', brand: 'C&B', stars: 4 },
    { id: 'cutlery-china-3', name: 'Bone China Item 3', price: '₹400', image: '/products/Cutlery/Bone China/3.webp', brand: 'Bone China', stars: 5 },
    { id: 'apsara-writing-kit-2', name: 'Apsara 250 Writing Kit (Blue/White)', price: '₹250', image: '/products/Stationery/Apsara/2.webp', brand: 'Apsara', stars: 4 },
    { id: 'boat-storm-infinity', name: 'boAt New Launch Storm Infinity Max, 20 Days Maximum Battery', price: '₹1,400', image: '/products/Electronics/Boat/2.webp', brand: 'Boat', stars: 4 },
    { id: 'home-decore-item-5', name: 'Home Decore Item 5', price: '₹5,000', image: '/products/Home Decore/5.webp', brand: 'C&B', stars: 3 },
];

// --- NEW ARRIVALS DATA ARRAY ---
const NEW_ARRIVALS = [
    { id: 'cnb-new-15', name: 'C&B Product 15', price: '₹400', image: '/products/C&B Products/15.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-16', name: 'C&B Product 16', price: '₹400', image: '/products/C&B Products/16.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-11', name: 'C&B Product 11', price: '₹400', image: '/products/C&B Products/11.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-10', name: 'C&B Product 10', price: '₹400', image: '/products/C&B Products/10.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-14', name: 'C&B Product 14', price: '₹400', image: '/products/C&B Products/14.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-13', name: 'C&B Product 13', price: '₹400', image: '/products/C&B Products/13.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-1', name: 'C&B Product 1', price: '₹400', image: '/products/C&B Products/1.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-2', name: 'C&B Product 2', price: '₹400', image: '/products/C&B Products/2.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-3', name: 'C&B Product 3', price: '₹400', image: '/products/C&B Products/3.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-4', name: 'C&B Product 4', price: '₹400', image: '/products/C&B Products/4.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-5', name: 'C&B Product 5', price: '₹400', image: '/products/C&B Products/5.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-9', name: 'C&B Product 9', price: '₹400', image: '/products/C&B Products/9.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-8', name: 'C&B Product 8', price: '₹400', image: '/products/C&B Products/8.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-7', name: 'C&B Product 7', price: '₹400', image: '/products/C&B Products/7.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-6', name: 'C&B Product 6', price: '₹400', image: '/products/C&B Products/6.webp', brand: 'C&B', stars: 5 },
    { id: 'cnb-new-12', name: 'C&B Product 12', price: '₹400', image: '/products/C&B Products/12.webp', brand: 'C&B', stars: 5 },
];


// Accept the `products` prop containing the ALL_PRODUCTS object from App.js
const HomePage = ({ onAddToCart, user, onLogout, products }) => {
    const navigate = useNavigate(); // Initialize navigation hook

    // Logic for the Hero Slider (kept simple for context)
    const heroImages = [
        "/images/Hero/h1.png", "/images/Hero/h2.jpg", "/images/Hero/h3.jpg",
        "/images/Hero/h4.png", "/images/Hero/h5.jpg", "/images/Hero/h6.jpg"
    ];
    const [heroIndex, setHeroIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setHeroIndex(prevIndex => (prevIndex + 1) % heroImages.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [heroImages.length]);

    const nextHeroSlide = (e) => {
        e.preventDefault();
        setHeroIndex(prevIndex => (prevIndex + 1) % heroImages.length);
    };

    const prevHeroSlide = (e) => {
        e.preventDefault();
        setHeroIndex(prevIndex => (prevIndex - 1 + heroImages.length) % heroImages.length);
    };

    // Images for the product sliders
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
    
    // --- NEW SEARCH HANDLER ---
    const handleProductSearch = (query) => {
        if (!query || query.trim() === '') return;

        const normalizedQuery = query.trim().toLowerCase();
        const allProductsArray = Object.values(products);

        // Simple linear search logic: find the first product whose name contains the query
        const foundProduct = allProductsArray.find(product => 
            product.name.toLowerCase().includes(normalizedQuery)
        );

        if (foundProduct) {
            // Redirect to the single product detail page using its ID
            navigate(`/product/${foundProduct.id}`);
        } else {
            // You might want a better UX here, but for now, we'll log/alert
            console.log(`No product found for query: ${query}`);
            alert(`Sorry, no product found matching "${query}".`);
        }
    };


    return (
        <div>
            {/* Inject the search handler into the Header component */}
            <Header user={user} onLogout={onLogout} onSearch={handleProductSearch} />

            <section id="hero" >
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
            
            <section id="features">
                <div className="fe-box header-box">
                    <div className="box-col">
                        <h6>STATIONERY BRANDS</h6>
                        <div className="brand-grid">
                            <img src="/images/Box1/1.png" alt="" />
                            <img src="/images/Box1/2.png" alt="" />
                            <img src="/images/Box1/3.png" alt="" />
                            <img src="/images/Box1/4.png" alt="" />
                        </div>
                        {/* Corrected Link to the Stationery page */}
                        <Link to="/stationary">Shop More</Link>
                    </div>
                    <div className="box-col">
                        <h6>TOYS BRANDS</h6>
                        <div className="brand-grid">
                            <img src="/images/Box2/1.png" alt="" />
                            <img src="/images/Box2/2.png" alt="" />
                            <img src="/images/Box2/3.png" alt="" />
                            <img src="/images/Box2/4.png" alt="" />
                        </div>
                        <Link to="#">Shop More</Link>
                    </div>
                    <div className="box-col">
                        <h6>ELECTRONICS BRANDS</h6>
                        <div className="brand-grid">
                            <Link to="/samsung"><img src="/images/Box3/1.png" alt="" /></Link>
                            <img src="/images/Box3/2.jpg" alt="" />
                            <img src="/images/Box3/3.png" alt="" />
                            <img src="/images/Box3/4.jpg" alt="" />
                        </div>
                        <Link to="/electronics">Shop More</Link>
                    </div>
                    <div className="box-col">
                        <h6>APPLIANCES BRANDS</h6>
                        <div className="brand-grid">
                            <img src="/images/Box4/1.png" alt="" />
                            <img src="/images/Box4/2.png" alt="" />
                            <img src="/images/Box4/3.png" alt="" />
                            <img src="/images/Box4/4.png" alt="" />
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
            
            <section id="slider">
                <h6 style={{fontSize: '15px'}}>Best Seller in Toys</h6>
                <ProductSlider images={productImages} />
            </section>
            
            <section id="products" className="section-p1">
                <h3 style={{fontSize: '40px'}}>Featured Products</h3>
                <div className="pro-container">
                    {/* Dynamic Featured Products List */}
                    {FEATURED_PRODUCTS.map(product => (
                        <div className="pro" key={product.id}>
                            {/* Ensure Product links go to the correct detail page */}
                            <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} /></Link>
                            <div className="decs">
                                <span>{product.brand}</span>
                                <h5>{product.name}</h5>
                                <div className="star">
                                    {renderStars(product.stars)}
                                </div>
                                <h4>{product.price}</h4>
                            </div>
                            <Link to="#" onClick={(e) => { e.preventDefault(); onAddToCart(product); }}><FontAwesomeIcon icon={faShoppingCart} className='cart' /></Link>
                        </div>
                    ))}
                </div>
            </section>

            <section id="banner" className="section-m1" style={{backgroundImage: 'url("/images/Extras/2.png")'}}>
                <h3>Exclusive Sale</h3>
                <h3 style={{fontSize: '40px'}}>Up To <span>70% Off</span> On Books</h3>
                <button className="normal">Explore More</button>
            </section>

            <VideoSlider />

            <section id="products" className="section-p1">
                <h3 style={{fontSize: '35px'}}>New Arrivals</h3>
                <h3 style={{fontSize: '20px'}}>C&B Products</h3>
                <div className="pro-container">
                    {/* Dynamic New Arrivals/C&B Products List */}
                    {NEW_ARRIVALS.map(product => (
                        <div className="pro" key={product.id}>
                            {/* Ensure Product links go to the correct detail page */}
                            <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} /></Link>
                            <div className="decs">
                                <span>{product.brand}</span>
                                <h5>{product.name}</h5>
                                <div className="star">
                                    {renderStars(product.stars)}
                                </div>
                                <h4>{product.price}</h4>
                            </div>
                            <Link to="#" onClick={(e) => { e.preventDefault(); onAddToCart(product); }}><FontAwesomeIcon icon={faShoppingCart} className='cart' /></Link>
                        </div>
                    ))}
                </div>
            </section>
            
            <section id="sm-banner" className="section-p1">
                <div className="banner-box" style={{backgroundImage: 'url("/images/Extras/5.jpg")'}}>
                    <h2 style={{fontSize: '15px'}}>Crazy Deals</h2>
                    <h3 style={{fontSize: '25px'}}>Buy 1 Get 1 Free</h3>
                    <span>On C&B Products</span>
                    <button className="white">Learn More</button>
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
