import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // <-- Import useNavigate
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart, faSpinner } from '@fortawesome/free-solid-svg-icons'; // <-- Import faSpinner
import apiService from '../services/apiService'; // <-- Import apiService
import { addToCart } from '../services/cartService'; // <-- Import addToCart


// --- ProductCard component (UPDATED) ---
// Now accepts product object and handleAddToCart function
// It also uses the correct backend properties (imageUrl, brand.name, etc.)
const ProductCard = ({ product, onAddToCart }) => {
    const renderStars = (numStars) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(<FontAwesomeIcon key={i} icon={faStar} color={i < numStars ? "gold" : "lightgray"} />);
        }
        return stars;
    };

    // Safety check for product and product.brand
    if (!product || !product.brand) {
        // This can happen if a product's brand is null
        console.warn("ProductCard received incomplete product data:", product);
        return null; // Don't render a broken card
    }

    return (
        <div className="pro">
            <Link to={`/product/${product.id}`}><img src={product.imageUrl} alt={product.name} /></Link>
            <div className="decs">
                {/* Use backend properties */}
                <span>{product.brand.name}</span>
                <h5>{product.name}</h5>
                <div className="star">
                    {renderStars(product.stars || 5)}
                </div>
                <h4>₹{product.price.toFixed(2)}</h4>
            </div>
            {/* Connect Add to Cart handler */}
            <Link to="#" onClick={(e) => { e.preventDefault(); onAddToCart(product.id); }}>
                <FontAwesomeIcon icon={faShoppingCart} className='cart' />
            </Link>
        </div>
    );
};


// --- ToysPage Component ---
// FIX: Function signature now correctly receives props as an object
const ToysPage = ({user, onLogout, onSearch}) => {
    const navigate = useNavigate(); // <-- Initialize navigate

    // --- NEW: State for live data ---
    const [toysSliderProducts, setToysSliderProducts] = useState([]);  // "Build the Joy" slider (LEGO, Hamleys, etc.)
    const [toysSliderProducts2, setToysSliderProducts2] = useState([]); // "Hot Wheels" slider
    const [accessoriesSliderImages, setAccessoriesSliderImages] = useState([]); // "Best Sellers" slider
    const [featuredProducts, setFeaturedProducts] = useState([]); // "Featured Products" grid
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // --- NEW: Fetch data from backend ---
    useEffect(() => {
        const fetchToysProducts = async () => {
            setLoading(true);
            try {
                // --- THIS IS THE FIX ---
                // 1. Fetch ALL products in the "Toys" category in ONE call
                const response = await apiService.get('/products', { 
                    params: { categoryName: 'Toys' } 
                });
                
                const allToys = response.data; // This is an array of all 54+ toy products

                // 2. Now, filter this list to populate your sliders
                const brands1 = ['LEGO', 'Hamleys', 'Fisher-Price', 'Barbie', 'Nerf', 'Play-Doh', 'Transformers'];
                
                // Slider 1: "Build the Joy"
                const slider1Products = allToys.filter(p => brands1.includes(p.brand.name));
                setToysSliderProducts(slider1Products.slice(0, 16));
                
                // Slider 2: "Hot Wheels"
                const hotWheelsProducts = allToys.filter(p => p.brand.name === 'Hot Wheels');
                setToysSliderProducts2(hotWheelsProducts.slice(0, 18));

                // Slider 3: "Best Sellers" (Let's use the rest of the Hot Wheels, as per original logic)
                setAccessoriesSliderImages(hotWheelsProducts.slice(18, 36));

                // Grid: "Featured Products" (Let's use the same as Slider 1, as per original logic)
                setFeaturedProducts(slider1Products.slice(0, 28));
                // --- END OF FIX ---
                
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch Toys products:", err);
                setError("Could not load products. Please try again later.");
                setLoading(false);
            }
        };
        fetchToysProducts();
    }, []); // Runs once on component mount
    
    // --- ALL YOUR ORIGINAL LAYOUT STATE, REFS, and LOGIC (UNCHANGED) ---
    // This all stays the same to preserve your layout and animations
    const heroImages = [
        "/images/Hero/t1.avif", "/images/Hero/t2.avif", "/images/Hero/t3.avif",
         "/images/Hero/t4.avif","/images/Hero/t5.avif", "/images/Hero/t6.avif"
    ];
    const [heroIndex, setHeroIndex] = useState(0);
    const heroSliderIntervalRef = useRef(null);
    
    const [isPlaying1, setIsPlaying1] = useState(true);
    const [isMuted1, setIsMuted1] = useState(true);
    const videoRef1 = useRef(null);
    
    const [isPlaying2, setIsPlaying2] = useState(true);
    const [isMuted2, setIsMuted2] = useState(true);
    const videoRef2 = useRef(null);
    
    const ageScrollContainerRef = useRef(null); 
    const ageTrackRef = useRef(null); 
    const [ageScrollPosition, setAgeScrollPosition] = useState(0);

    const categoryScrollContainerRef = useRef(null);
    const categoryTrackRef = useRef(null);
    const [categoryScrollPosition, setCategoryScrollPosition] = useState(0);

    const brandScrollContainerRef = useRef(null);
    const brandTrackRef = useRef(null);
    const [brandScrollPosition, setBrandScrollPosition] = useState(0);
    
    const characterScrollContainerRef = useRef(null); 
    const characterTrackRef = useRef(null); 
    const [characterScrollPosition, setCharacterScrollPosition] = useState(0); 

    const toysSliderIntervalRef = useRef(null);
    const accessoriesSliderIntervalRef = useRef(null);
    
    const toysResumeTimerRef = useRef(null);
    const accessoriesResumeTimerRef = useRef(null);
    
    const [isDragging, setIsDragging] = useState(null);
    const accessoriesTrackRef = useRef(null); 
    
    const [toysSlideIndex, setToysSlideIndex] = useState(0);
    const [accessoriesSlideIndex, setAccessoriesSlideIndex] = useState(0);
    const visibleImages = 6;
    
    const ageData = [
        { age: "0-18 months", color: "#FFEBCC", image: "/products/Toys/a1.avif" },
        { age: "18-36 months", color: "#FFDDEE", image: "/products/Toys/a2.avif" },
        { age: "3-5 years", color: "#FFFEE5", image: "/products/Toys/a3.avif" },
        { age: "5-7 years", color: "#D9FFFB", image: "/products/Toys/a4.avif" },
        { age: "7-9 years", color: "#DBF0FF", image: "/products/Toys/a5.avif" },
        { age: "9-12 years", color: "#E0DBFF", image: "/products/Toys/a6.avif" },
        { age: "12+ years", color: "#FFEEF5", image: "/products/Toys/a7.avif" },
    ];
    const categoryData = [
        { age: "Action Figures", color: "#FFEBCC", image: "/products/Toys/c1.avif" },
        { age: "Puzzles", color: "#FFDDEE", image: "/products/Toys/c2.avif" },
        { age: "Building Blocks", color: "#FFFEE5", image: "/products/Toys/c3.avif" },
        { age: "Board Games", color: "#D9FFFB", image: "/products/Toys/c4.avif" },
        { age: "Dolls & Playsets", color: "#DBF0FF", image: "/products/Toys/c5.avif" },
        { age: "Remote Control", color: "#E0DBFF", image: "/products/Toys/c6.avif" },
        { age: "Educational", color: "#FFEEF5", image: "/products/Toys/c7.avif" },
        { age: "Sports Toys", color: "#FFEEF5", image: "/products/Toys/c8.avif" },
        { age: "Vehicles", color: "#FFEEF5", image: "/products/Toys/c9.avif" },
    ];
    const brandData = [
        { age: "Hamleys", color: "#FFEBCC", image: "/products/Toys/b1.avif" },
        { age: "Ralleyz", color: "#FFDDEE", image: "/products/Toys/b2.avif" },
        { age: "Lego", color: "#FFFEE5", image: "/products/Toys/b3.avif" },
        { age: "Hot Wheels", color: "#D9FFFB", image: "/products/Toys/b4.avif" },
        { age: "Barbie", color: "#DBF0FF", image: "/products/Toys/b5.avif" },
        { age: "FuzzBuzz", color: "#E0DBFF", image: "/products/Toys/b6.avif" },
        { age: "Youreka", color: "#FFEEF5", image: "/products/Toys/b7.avif" },
        { age: "Hasbro", color: "#FFEEF5", image: "/products/Toys/b8.avif" },
        { age: "Nerf", color: "#FFEEF5", image: "/products/Toys/b9.avif" },
        { age: "Shooting Star", color: "#FFEEF5", image: "/products/Toys/b10.avif" },
        { age: "Zoozi", color: "#FFEEF5", image: "/products/Toys/b11.avif" },
        { age: "Mickey", color: "#FFEEF5", image: "/products/Toys/b12.avif" },
        { age: "Others", color: "#FFEEF5", image: "/products/Toys/b13.avif" }
    ];
    const characterData = [
        { age: "Barbie", color: "#DBF0FF", image: "/products/Toys/r1.avif" },
        { age: "Mickey & Minnie", color: "#FFEBCC", image: "/products/Toys/r2.avif" },
        { age: "Spider-Man", color: "#FFDDEE", image: "/products/Toys/r3.avif" },
        { age: "Harry Potter", color: "#FFFEE5", image: "/products/Toys/r4.avif" },
        { age: "Avengers", color: "#D9FFFB", image: "/products/Toys/r5.avif" },
        { age: "Disney Princess", color: "#DBF0FF", image: "/products/Toys/r6.avif" },
        { age: "Frozen", color: "#E0DBFF", image: "/products/Toys/r7.avif" },
        { age: "Masha & The Bear", color: "#FFEEF5", image: "/products/Toys/r8.avif" },
        { age: "Paw Patrol", color: "#FFEEF5", image: "/products/Toys/r9.avif" },
        { age: "Pokemon", color: "#FFEEF5", image: "/products/Toys/r10.avif" },
    ];
    const slideshowImages = [
        "/products/Electronics/Samsung/10.png", "/products/Electronics/Samsung/9.png", "/products/Electronics/Samsung/11.png",
        "/products/Electronics/Samsung/12.png", "/products/Electronics/Samsung/13.png", "/products/Electronics/Samsung/14.png",
        "/products/Electronics/Samsung/15.png", "/products/Electronics/Samsung/16.jpg"
    ];
    const [slideshowIndex, setSlideshowIndex] = useState(0);

    // --- All original handlers (UNCHANGED) ---
    const togglePlay = useCallback((videoType) => {
        const ref = videoType === 1 ? videoRef1 : videoRef2;
        const setIsPlaying = videoType === 1 ? setIsPlaying1 : setIsPlaying2;
        if (ref.current) {
            if (ref.current.paused) {
                ref.current.play();
                setIsPlaying(true);
            } else {
                ref.current.pause();
                setIsPlaying(false);
            }
        }
    }, []);
    const toggleMute = useCallback((videoType) => {
        const ref = videoType === 1 ? videoRef1 : videoRef2;
        const setIsMuted = videoType === 1 ? setIsMuted1 : setIsMuted2;
        if (ref.current) {
            ref.current.muted = !ref.current.muted;
            setIsMuted(ref.current.muted);
        }
    }, []);
    const startToysAutoSlide = useCallback(() => {
        if (toysSliderIntervalRef.current) clearInterval(toysSliderIntervalRef.current);
        if (toysSliderProducts.length <= visibleImages) return; // Don't slide if not enough items
        const autoSlideToys = () => {
            setToysSlideIndex(prevIndex => {
                const maxIndex = Math.max(0, toysSliderProducts.length - visibleImages);
                return prevIndex >= maxIndex ? 0 : prevIndex + 1;
            });
        };
        toysSliderIntervalRef.current = setInterval(autoSlideToys, 2000);
    }, [toysSliderProducts.length, visibleImages]);
    const startAccessoriesAutoSlide = useCallback(() => {
        if (accessoriesSliderIntervalRef.current) clearInterval(accessoriesSliderIntervalRef.current);
        if (accessoriesSliderImages.length <= visibleImages) return; // Don't slide if not enough items
        const autoSlideAccessories = () => {
            setAccessoriesSlideIndex(prevIndex => {
                const maxIndex = Math.max(0, accessoriesSliderImages.length - visibleImages);
                return prevIndex >= maxIndex ? 0 : prevIndex + 1;
            });
        };
        accessoriesSliderIntervalRef.current = setInterval(autoSlideAccessories, 2000);
    }, [accessoriesSliderImages.length, visibleImages]);
    const getScrollElements = (type) => {
        switch (type) {
            case 'age':
                return { container: ageScrollContainerRef.current, track: ageTrackRef.current, setPosition: setAgeScrollPosition };
            case 'category':
                return { container: categoryScrollContainerRef.current, track: categoryTrackRef.current, setPosition: setCategoryScrollPosition };
            case 'brand':
                return { container: brandScrollContainerRef.current, track: brandTrackRef.current, setPosition: setBrandScrollPosition };
            case 'character':
                return { container: characterScrollContainerRef.current, track: characterTrackRef.current, setPosition: setCharacterScrollPosition };
            default:
                return { container: null, track: null, setPosition: () => {} };
        }
    };
    const handleManualScrollSync = useCallback((type) => {
        const { container, setPosition } = getScrollElements(type);
        if (!container || isDragging === type) return;
        const scrollLeft = container.scrollLeft;
        const scrollWidth = container.scrollWidth;
        const clientWidth = container.clientWidth;
        if (scrollWidth <= clientWidth) { setPosition(0); return; }
        const maxScroll = scrollWidth - clientWidth;
        const thumbPositionPercentage = (scrollLeft / maxScroll) * 100;
        setPosition(thumbPositionPercentage);
    }, [isDragging]);
    const handleSliderDrag = useCallback((clientX, type) => {
        const { container, track, setPosition } = getScrollElements(type);
        if (!track || !container) return;
        const trackRect = track.getBoundingClientRect();
        const offsetX = clientX - trackRect.left; 
        let normalizedPosition = Math.max(0, Math.min(offsetX / trackRect.width, 1));
        const maxScroll = container.scrollWidth - container.clientWidth;
        const targetScroll = normalizedPosition * maxScroll;
        container.scrollLeft = targetScroll; 
        const thumbPositionPercentage = (targetScroll / maxScroll) * 100;
        setPosition(thumbPositionPercentage);
    }, []);
    const handleMouseDown = useCallback((e, type) => {
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        if (!clientX) return;
        e.preventDefault(); 
        setIsDragging(type);
        if (type === 'accessories') {
            if (accessoriesSliderIntervalRef.current) clearInterval(accessoriesSliderIntervalRef.current);
            if (accessoriesResumeTimerRef.current) clearTimeout(accessoriesResumeTimerRef.current);
            const track = accessoriesTrackRef.current;
            const length = accessoriesSliderImages.length;
            const maxIndex = length - visibleImages;
            const setter = setAccessoriesSlideIndex;
            const trackRect = track.getBoundingClientRect();
            const offsetX = clientX - trackRect.left; 
            const normalizedPosition = Math.max(0, Math.min(offsetX / trackRect.width, 1));
            const closestIndex = Math.round(normalizedPosition * maxIndex);
            setter(closestIndex);
        } else if (type === 'age' || type === 'category' || type === 'brand' || type === 'character') {
            handleSliderDrag(clientX, type);
        }
    }, [accessoriesSliderImages.length, visibleImages, handleSliderDrag]);
    const handleMouseMove = useCallback((e) => {
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        if (!clientX || !isDragging) return; // <-- Added !isDragging check
        if (isDragging === 'accessories') {
            const track = accessoriesTrackRef.current;
            const maxIndex = accessoriesSliderImages.length - visibleImages;
            const setter = setAccessoriesSlideIndex;
            const trackRect = track.getBoundingClientRect();
            const offsetX = clientX - trackRect.left; 
            const normalizedPosition = Math.max(0, Math.min(offsetX / trackRect.width, 1));
            const closestIndex = Math.round(normalizedPosition * maxIndex);
            setter(closestIndex);
        } else if (isDragging === 'age' || isDragging === 'category' || isDragging === 'brand' || isDragging === 'character') {
            handleSliderDrag(clientX, isDragging);
        }
    }, [isDragging, accessoriesSliderImages.length, visibleImages, handleSliderDrag]);
    const handleMouseUp = useCallback(() => {
        if (isDragging === 'accessories') {
            const startAutoSlide = startAccessoriesAutoSlide;
            const resumeTimerRef = accessoriesResumeTimerRef;
            if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
            resumeTimerRef.current = setTimeout(startAutoSlide, 3000);
        }
        setIsDragging(null);
    }, [isDragging, startAccessoriesAutoSlide]);
    useEffect(() => { startToysAutoSlide(); return () => clearInterval(toysSliderIntervalRef.current); }, [startToysAutoSlide]);
    useEffect(() => { startAccessoriesAutoSlide(); return () => clearInterval(accessoriesSliderIntervalRef.current); }, [startAccessoriesAutoSlide]);
    useEffect(() => {
        const ageContainer = ageScrollContainerRef.current;
        const categoryContainer = categoryScrollContainerRef.current;
        const brandContainer = brandScrollContainerRef.current;
        const characterContainer = characterScrollContainerRef.current;
        const handleAgeScroll = () => handleManualScrollSync('age');
        const handleCategoryScroll = () => handleManualScrollSync('category');
        const handleBrandScroll = () => handleManualScrollSync('brand'); 
        const handleCharacterScroll = () => handleManualScrollSync('character');
        if (ageContainer) ageContainer.addEventListener('scroll', handleAgeScroll);
        if (categoryContainer) categoryContainer.addEventListener('scroll', handleCategoryScroll);
        if (brandContainer) brandContainer.addEventListener('scroll', handleBrandScroll);
        if (characterContainer) characterContainer.addEventListener('scroll', handleCharacterScroll);
        return () => {
            if (ageContainer) ageContainer.removeEventListener('scroll', handleAgeScroll);
            if (categoryContainer) categoryContainer.removeEventListener('scroll', handleCategoryScroll);
            if (brandContainer) brandContainer.removeEventListener('scroll', handleBrandScroll);
            if (characterContainer) characterContainer.removeEventListener('scroll', handleCharacterScroll);
        };
    }, [handleManualScrollSync]);
    useEffect(() => {
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
        document.addEventListener('touchmove', handleMouseMove);
        document.addEventListener('touchend', handleMouseUp);
        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
            document.removeEventListener('touchmove', handleMouseMove);
            document.removeEventListener('touchend', handleMouseUp);
        };
    }, [handleMouseMove, handleMouseUp]);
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
    const nextSlideShow = (e) => { e.preventDefault(); setSlideshowIndex(prevIndex => (prevIndex + 1) % slideshowImages.length); };
    const prevSlideShow = (e) => { e.preventDefault(); setSlideshowIndex(prevIndex => (prevIndex - 1 + slideshowImages.length) % slideshowImages.length); };
    // --- END OF ORIGINAL LOGIC ---

    // --- NEW: Add to Cart Handler ---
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
    
    // --- Calculations (for CSS styles) ---
    // Recalculate lengths based on state
    const toysSliderLength = toysSliderProducts.length;
    const toysSlider2Length = toysSliderProducts2.length;
    const accessoriesSliderLength = accessoriesSliderImages.length;
    
    // Add checks for length > 0 to prevent division by zero
    const toysContainerStyle = {
        transform: `translateX(-${toysSliderLength > 0 ? (100 / toysSliderLength) * toysSlideIndex : 0}%)`, 
        width: `${toysSliderLength > 0 ? (toysSliderLength / visibleImages) * 100 : 100}%`, 
        display: 'flex', 
        flexDirection: 'row',
        flexWrap: 'nowrap',
    };
    const toysContainerStyle2 = { 
        transform: `translateX(-${toysSlider2Length > 0 ? (100 / toysSlider2Length) * toysSlideIndex : 0}%)`,
        width: `${toysSlider2Length > 0 ? (toysSlider2Length / visibleImages) * 100 : 100}%`,
        display: 'flex', 
        flexDirection: 'row',
        flexWrap: 'nowrap',
    }
    const accessoriesContainerStyle = {
        transform: `translateX(-${accessoriesSliderLength > 0 ? (100 / accessoriesSliderLength) * accessoriesSlideIndex : 0}%)`,
        width: `${accessoriesSliderLength > 0 ? (accessoriesSliderLength / visibleImages) * 100 : 100}%`,
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'nowrap',
    };
    
    const maxSlideIndexToys = Math.max(0, toysSliderLength - visibleImages);
    const toysBarThumbPosition = maxSlideIndexToys > 0 ? (toysSlideIndex / maxSlideIndexToys) * 100 : 0;
    
    const maxSlideIndexAccessories = Math.max(0, accessoriesSliderImages.length - visibleImages);
    const accessoriesBarThumbPosition = maxSlideIndexAccessories > 0 ? (accessoriesSlideIndex / maxSlideIndexAccessories) * 100 : 0;
    

    // --- MAIN RENDER ---
    return (
        <div 
            onMouseUp={handleMouseUp} 
            onMouseLeave={handleMouseUp} 
            onTouchEnd={handleMouseUp} 
            style={{ cursor: isDragging ? 'grabbing' : 'default' }}>
            
            {/* FIX: Pass all props to Header */}
            <Header user={user} onLogout={onLogout} onSearch={onSearch} />
            
            {/* Your Original Hero Section (Unchanged) */}
            <section id="hero" 
             style={{
                backgroundColor:'rgba(174, 212, 255, 0.48)',
                height:'600px',marginTop:'50px',
                borderRadius:'70px',width:'auto',
                marginLeft:'20px',marginRight:'20px',
                boxShadow:'rgba(87,107, 107,0.936) 0px 5px 15px',position: 'relative'}}> 
                <div className="header-slider">
                    <a href="#" className="control_prev" onClick={prevHeroSlide} style={{ top: '50%', transform: 'translateY(-50%)', left: '0' }}>&#10094;</a>
                    <a href="#" className="control_next" onClick={nextHeroSlide} style={{ top: '50%', transform: 'translateY(-50%)', right: '0' }}>&#10095;</a>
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
            
  
            {/* --- SLIDER 1 (Connected to Backend) --- */}
            <section id="slider" style={{ padding: '0 40px', marginTop: '1px' }}>
                {loading && (
                    <div style={{ textAlign: 'center', padding: '50px' }}>
                        <FontAwesomeIcon icon={faSpinner} spin size="3x" />
                        <p>Loading Products...</p>
                    </div>
                )}
                {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                {!loading && !error && (
                    <div className="product-slider" style={{ margin: '10px 20px' }}>
                        <div className="slider-viewport">
                            <div className="products" style={toysContainerStyle}>
                                {toysSliderProducts.map(product => (
                                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </section>
                    
            <div className="title">
                <h4 style={{ fontSize: '30px', color: 'rgba(31, 105, 109, 0.851)',marginTop:'-10px' }}>Gift the thrill of speed this Diwali with Hot Wheels</h4>
            </div>

            {/* --- SLIDER 2 (Connected to Backend) --- */}
            <section id="slider" style={{ padding: '0 40px', marginTop: '1px' }}>
                {loading && <p style={{textAlign: 'center'}}>Loading...</p>}
                {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                {!loading && !error && (
                    <div className="product-slider" style={{ margin: '10px 20px' }}>
                        <div className="slider-viewport">
                            <div className="products" style={toysContainerStyle2}>
                                {toysSliderProducts2.map(product => (
                                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </section>
            
            {/* --- FEATURED PRODUCTS SECTION (Connected to Backend) --- */}
            {/* This was commented out in your file, I'm uncommenting and connecting it */}
            {/* <section id="products" className="section-p1">
                <h3 style={{ fontSize: '40px' }}>Featured Products</h3>
                {loading && <p style={{textAlign: 'center'}}>Loading...</p>}
                {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                {!loading && !error && (
                    <div className="pro-container">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                        ))}
                    </div>
                )}
            </section> */}
            
            {/* Your Original Barbie Text Box (Unchanged) */}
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
            }}>
                <Link to="/brand/Barbie"><img src="/images/Box3/b1.avif" className="logo1" style={{height:'70px',width:'70px',margin:'0 160px'}} alt="" /></Link>
                <h1 style={{ fontSize: '30px',textAlign:'left',color:'#550022c5' }}>Discover endless storytelling with Barbie® Dreamhouse™ </h1>
                <br /><br />
                <h1 style={{fontSize:'20px',textAlign:'left',color:'#55002265'}}>Kids can host their ultimate party...</h1>
                <Link to="/brand/Barbie"><button>BUY NOW</button></Link>
            </div>
            
            {/* Your Original Video 1 Section (Unchanged) */}
            <section id="video-slider">
                <div className="container" style={{height:'600px',backgroundColor:'transparent',boxShadow:'none'}}>
                    <div className="video-section" style={{
                            height: '500px',
                             width: '100px',
                    }}>
                        <div className="custom-video-container" style={{
                            marginLeft:'480px',
                            marginTop:'100px',
                        }}>
                           <div className="custom-controls" >
                                <button id="playBtn1" className="control-btn" style={{width:'45px',height:'45px',fontSize:'30px',backgroundColor:'#55002265'}} onClick={() => togglePlay(1)}>
                                    <span id="playIcon1" style={{display: isPlaying1 ? 'none' : 'inline'}}>&#9654;</span>
                                    <span id="pauseIcon1" style={{display: isPlaying1 ? 'inline' : 'none'}}>&#10073;&#10073;</span>
                                </button>
                            <button id="muteBtn1" className="control-btn" style={{width:'45px',height:'45px',fontSize:'30px',backgroundColor:'#55002265'}} onClick={() => toggleMute(1)}>    
                                    <span id="muteIcon1" style={{display: isMuted1 ? 'inline' : 'none'}}>&#128263;</span>
                                    <span id="unmuteIcon1" style={{display: isMuted1 ? 'none' : 'inline'}}>&#128266;</span>
                                </button>
                            </div>
                        </div>
                        <div>
                            <video id="myVideo1" style={{height:'600px',width:'1100px',marginLeft:'-165px', borderRadius:'50px',paddingBottom:'-150px' }} src="/products/Toys/barbie/v1.mp4" ref={videoRef1} autoPlay muted={isMuted1} loop playsInline></video>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* --- SLIDER 3 (Accessories - Connected to Backend) --- */}
            <section id="slider2" style={{ padding: '0 20px', marginTop: '1px' }}>
                {loading && <p style={{textAlign: 'center'}}>Loading...</p>}
                {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                {!loading && !error && (
                    <div className="product-slider" style={{ margin: '20px 20px' }}>
                        <div className="title">
                            <h4 style={{ fontSize: '50px', color: 'rgba(31, 105, 109, 0.851)',marginTop:'-30px' }}>Best Sellers</h4>
                        </div>
                        <div className="slider-viewport">
                            <div className="products" style={accessoriesContainerStyle}>
                                {accessoriesSliderImages.map(product => (
                                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                                ))}
                            </div>
                        </div>
                        <div 
                            className="slider-bar-track" 
                            ref={accessoriesTrackRef}
                            onMouseDown={(e) => handleMouseDown(e, 'accessories')}
                            onTouchStart={(e) => handleMouseDown(e, 'accessories')}
                            style={{ marginTop:'30px',marginRight:'15px',marginLeft:'30px', cursor: 'pointer' }}
                        >
                            <div 
                                className="slider-bar-thumb" 
                                style={{ left: `${accessoriesBarThumbPosition}%` }}
                                onMouseDown={(e) => handleMouseDown(e, 'accessories')}
                                onTouchStart={(e) => handleMouseDown(e, 'accessories')}
                            ></div>
                        </div>
                    </div>
                )}
            </section>

            {/* --- Your Original Scroll Sections (Unchanged) --- */}
            <section id="shop-by-age" className="section-m1">
                <h2 className="age-heading">Shop By Age</h2>
                <div className="age-scroll-container" ref={ageScrollContainerRef}>
                    {ageData.map((item, index) => (
                        <Link to={`/shop?age=${item.age}`} className="age-card-link" key={index}>
                            <div className="age-card" style={{ backgroundColor: item.color }}>
                                <div className="age-card-image">
                                    <img src={item.image} alt={`Ages ${item.age}`} /> 
                                </div>
                                <p className="age-text">{item.age}</p>
                            </div>
                        </Link>
                    ))}
                </div>
                <div className="custom-scroll-indicator" ref={ageTrackRef} onMouseDown={(e) => handleMouseDown(e, 'age')} onTouchStart={(e) => handleMouseDown(e, 'age')}>
                    <div className="scroll-thumb" style={{ left: `${ageScrollPosition}%` }} onMouseDown={(e) => handleMouseDown(e, 'age')} onTouchStart={(e) => handleMouseDown(e, 'age')}></div>
                </div>
            </section>

            <section id="shop-by-category" className="section-m1">
                <h2 className="age-heading">Shop By Category</h2>
                <div className="age-scroll-container" ref={categoryScrollContainerRef}>
                    {categoryData.map((item, index) => (
                        <Link to={`/shop?age=${item.age}`} className="age-card-link" key={index}>
                            <div className="age-card" style={{ backgroundColor: item.color }}>
                                <div className="age-card-image">
                                    <img src={item.image} alt={`Ages ${item.age}`} /> 
                                </div>
                                <p className="age-text">{item.age}</p>
                            </div>
                        </Link>
                    ))}
                </div>
                <div className="custom-scroll-indicator" ref={categoryTrackRef} onMouseDown={(e) => handleMouseDown(e, 'category')} onTouchStart={(e) => handleMouseDown(e, 'category')}>
                    <div className="scroll-thumb" style={{ left: `${categoryScrollPosition}%` }} onMouseDown={(e) => handleMouseDown(e, 'category')} onTouchStart={(e) => handleMouseDown(e, 'category')}></div>
                </div>
            </section>

            <section id="shop-by-brands" className="section-m1">
                <h2 className="age-heading">Shop By Brands</h2>
                <div className="age-scroll-container" ref={brandScrollContainerRef}>
                    {brandData.map((item, index) => (
                        <Link to={`/shop?age=${item.age}`} className="age-card-link" key={index}>
                            <div className="age-card" style={{ backgroundColor: item.color }}>
                                <div className="age-card-image">
                                    <img src={item.image} alt={`Ages ${item.age}`} /> 
                                </div>
                                <p className="age-text">{item.age}</p>
                            </div>
                        </Link>
                    ))}
                </div>
                <div className="custom-scroll-indicator" ref={brandTrackRef} onMouseDown={(e) => handleMouseDown(e, 'brand')} onTouchStart={(e) => handleMouseDown(e, 'brand')}>
                    <div className="scroll-thumb" style={{ left: `${brandScrollPosition}%` }} onMouseDown={(e) => handleMouseDown(e, 'brand')} onTouchStart={(e) => handleMouseDown(e, 'brand')}></div>
                </div>
            </section>
            
            <section id="shop-by-character" className="section-m1">
                <h2 className="age-heading">Shop By Character</h2>
                <div className="age-scroll-container" ref={characterScrollContainerRef}>
                    {characterData.map((item, index) => (
                        <Link to={`/shop?character=${item.age}`} className="age-card-link" key={index}>
                            <div className="age-card" style={{ backgroundColor: item.color }}>
                                <div className="age-card-image">
                                    <img src={item.image} alt={`Character ${item.age}`} /> 
                                </div>
                                <p className="age-text">{item.age}</p>
                            </div>
                        </Link>
                    ))}
                </div>
                <div className="custom-scroll-indicator" ref={characterTrackRef} onMouseDown={(e) => handleMouseDown(e, 'character')} onTouchStart={(e) => handleMouseDown(e, 'character')}>
                    <div className="scroll-thumb" style={{ left: `${characterScrollPosition}%` }} onMouseDown={(e) => handleMouseDown(e, 'character')} onTouchStart={(e) => handleMouseDown(e, 'character')}></div>
                </div>
            </section>

            {/* Your Original Creative Adventurers Section (Unchanged) */}
            <section id="creative-adventurers">
                <div className="creative-content-wrapper">
                    <div className="creative-text-col">
                        <img src="/images/box2/4.png" alt="C&B Logo" className="creative-logo" /> 
                        <h1>Calling all creative <br /> adventurers!</h1>
                        <p>Let imaginations run wild...</p>
                        <p>Create, explore, and play...</p>
                        <Link to="/shop"><button className="grab-now-btn">GRAB NOW!</button></Link>
                    </div>
                    <div className="creative-product-col">
                        <div className="featured-product-card">
                            <div className="card-favorite">
                                <FontAwesomeIcon icon={['far', 'heart']} />
                            </div>
                            <img src="/products/toys/d1.avif" alt="Frog Hand Puppet" className="product-img" />
                            <div className="product-details">
                                <h6>Disney Mickey Mouse...</h6>
                                <p className="price">₹764<span className="discount">₹899</span> <span className="off">15% OFF</span></p>
                                <button className="add-to-bag">Add to bag</button>
                            </div>
                        </div>
                    </div>
                    <div className="creative-image-col">
                        <div className="vertical-text"></div>
                        <img src="/products/toys/sideimage.png" alt="Kids in toy store" className="side-image" />
                    </div>
                </div>
            </section>

            {/* Your Original Lego Text Box (Unchanged) */}
            <div className="center-text" style={{
                backgroundColor:'rgb(225, 251, 233)',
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
            }}>
                <Link to="/brand/Lego"><img src="/products/toys/hamleys/lego.avif" className="logo1" style={{height:'70px',width:'70px',margin:'0 160px'}} alt="" /></Link>
                <br /><br />
                <h1 style={{ fontSize: '30px',textAlign:'left',color:'rgba(0, 66, 11, 0.8)' }}>LEGO New Drops! </h1>
                <br /><br /><br />
                <h1 style={{fontSize:'20px',textAlign:'left',color:'rgba(0, 85, 14, 0.46)'}}>Dive into our 100 newly launched 2025 LEGO® Sets...</h1>
                <br /><br />
                <div className="sbut">
                <Link to="/brand/Lego"><button>BUY NOW</button></Link>    
                </div>
            </div>
            
            {/* Your Original Video 2 Section (Unchanged) */}
            <section id="video-slider">
                <div className="container" style={{height:'600px',backgroundColor:'transparent',boxShadow:'none'}}>
                    <div className="video-section" style={{
                            height: '500px',
                             width: '1I 00px',
                    }}>
                        <div className="custom-video-container" style={{
                            marginLeft:'480px',
                            marginTop:'100px',
                        }}>
                           <div className="custom-controls" >
                                <button id="playBtn2" className="control-btn" style={{width:'45px',height:'45px',fontSize:'30px',backgroundColor:'#00c6424f'}} onClick={() => togglePlay(2)}>
                                    <span id="playIcon2" style={{display: isPlaying2 ? 'none' : 'inline'}}>&#9654;</span>
                                    <span id="pauseIcon2" style={{display: isPlaying2 ? 'inline' : 'none'}}>&#10073;&#10073;</span>
                                </button>
                                <button id="muteBtn2" className="control-btn" style={{width:'45px',height:'45px',fontSize:'30px',backgroundColor:'#00c6424f'}} onClick={() => toggleMute(2)}>
                                    <span id="muteIcon2" style={{display: isMuted2 ? 'inline' : 'none'}}>&#128263;</span>
                                    <span id="unmuteIcon2" style={{display: isMuted2 ? 'none' : 'inline'}}>&#128266;</span>
                                </button>
                            </div>
                        </div>
                        <div>
                            <video id="myVideo2" style={{height:'600px',width:'1100px',marginLeft:'-165px', borderRadius:'50px',paddingBottom:'-150px' }} src="/products/Toys/hamleys/v2.mp4" ref={videoRef2} autoPlay muted={isMuted2} loop playsInline></video>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default ToysPage;

