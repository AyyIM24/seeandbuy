import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom'; // <-- Import useParams
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart, faArrowRight, faSpinner } from '@fortawesome/free-solid-svg-icons';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { addToCart } from '../services/cartService';

// This is the new, reusable Brand Page
// It replaces DomsPage, SamsungPage, ApsaraPage, etc.
const BrandPage = ({user, onLogout, onSearch, products, loading}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 12; 
    const navigate = useNavigate(); 
    
    // --- NEW: Get the brandName from the URL ---
    // e.g., if URL is /brand/Doms, brandName will be "Doms"
    const { brandName } = useParams();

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
        } catch (err)
        {
            console.error("Failed to add to cart:", err);
            alert("Failed to add product to cart. Please try again.");
        }
    };
    
    // --- THIS IS THE FIX ---
    // 1. Convert the 'products' OBJECT prop into an ARRAY
    const productList = Object.values(products);
    
    // 2. Filter the ARRAY to ONLY get products for this brand
    // We replace "%20" with " " to match the data (e.g., "Hot Wheels")
    const decodedBrandName = brandName.replace(/%20/g, ' '); // Fix for spaces
    const brandProducts = productList.filter(p => 
        p.brand && p.brand.toLowerCase() === decodedBrandName.toLowerCase()
    );
    // --- END OF FIX ---

    // --- Logic now uses the filtered 'brandProducts' list ---
    const totalPages = Math.ceil(brandProducts.length / productsPerPage);
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = brandProducts.slice(indexOfFirstProduct, indexOfLastProduct);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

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
            <div className="doms-page-container"> {/* We can keep this class for styling */}
                
                {/* --- THIS IS THE FIX for the banner --- */}
                {/* I removed the leading "/" from the image paths */}
                {decodedBrandName.toLowerCase() === 'doms' && (
                    <div className="header-img">
                        <img src="/images/Hero/dom_ban.png" alt="Doms Banner" />
                    </div>
                )}
                {decodedBrandName.toLowerCase() === 'samsung' && (
                    <div className="header-img">
                        <img src="/images/Extras/Your paragraph text.png" alt="Samsung Banner" />
                    </div>
                )}
                {decodedBrandName.toLowerCase() === 'hauser' && (
                    <div className="header-img">
                        <img src="/products/stationery/hauser/banner.jpg" alt="Samsung Banner" />
                    </div>
                )}
                {decodedBrandName.toLowerCase() === 'faber-castell' && (
                    <div className="header-img">
                        <img src="/products/stationery/faber-castell/banner.jpg" alt="Samsung Banner" />
                    </div>
                )}
                {decodedBrandName.toLowerCase() === 'apsara' && (
                    <div className="header-img">
                        <img src="/products/stationery/apsara/banner.webp" alt="Samsung Banner" />
                    </div>
                )}
                {decodedBrandName.toLowerCase() === 'barbie' && (
                    <div className="header-img">
                        <img src="/products/toys/barbie/banner.webp" alt="Samsung Banner" />
                    </div>
                )}
                {decodedBrandName.toLowerCase() === 'hot wheels' && (
                    <div className="header-img">
                        <img src="/products/toys/hotwheels/banner.jpg" alt="Samsung Banner" />
                    </div>
                )}
                {decodedBrandName.toLowerCase() === 'hamleys' && (
                    <div className="header-img">
                        <img src="/products/toys/hamleys/banner.jpg" alt="Samsung Banner" />
                    </div>
                )}
                {decodedBrandName.toLowerCase() === 'apple' && (
                    <div className="header-img">
                        <img src="/products/electronics/apple/banner.webp" alt="Samsung Banner" />
                    </div>
                )}
               

                
                <section id="products" className="section-p1">
                    {/* --- DYNAMIC TITLE --- */}
                    <h3 style={{ fontSize: '40px', textTransform: 'capitalize',marginTop:"50px" }}>{decodedBrandName} Products</h3>
                    
                    {loading && (
                        <div style={{ textAlign: 'center', padding: '100px', fontSize: '24px' }}>
                            <FontAwesomeIcon icon={faSpinner} spin size="2x" />
                            <p>Loading Products...</p>
                        </div>
                    )}

                    {!loading && currentProducts.length === 0 && (
                        <p style={{textAlign: 'center', padding: '50px', fontSize: '18px'}}>
                            No "{decodedBrandName}" products found for this search.
                         </p>
                    )}

                    {!loading && currentProducts.length > 0 && (
                        <div className="pro-container">
                            {currentProducts.map(product => ( 
                                <div className="pro" key={product.id}> 
                                    {/* We use product.imageUrl which is now fixed */}
                                    <Link to={`/product/${product.id}`}><img src={product.imageUrl} alt={product.name} /></Link>
                                    <div className="decs">
                                        <span>{product.brand}</span>
                                        <h5>{product.name}</h5>
                                        <div className="star">
                                            {renderStars(product.stars || 5)}
                                        </div>
                                        <h4>{product.price}</h4>
                                    </div>
                                    <Link to="#" onClick={(e) => {e.preventDefault(); handleAddToCart(product.id);}}>
                                        <FontAwesomeIcon icon={faShoppingCart} className='cart' />
                                    </Link> 
                                </div>
                            ))}
                        </div>
                    )}
                </section>
                
                {!loading && totalPages > 1 && (
                    <section id="pagination" className="section-p1">
                        {[...Array(totalPages)].map((_, i) => (
                            <Link 
                                key={i + 1} 
                                to="#" 
                                onClick={() => paginate(i + 1)}
                                className={currentPage === i + 1 ? 'active' : ''}
                            >
                                {i + 1}
                            </Link>
                        ))}
                        <Link to="#" onClick={() => paginate(currentPage < totalPages ? currentPage + 1 : currentPage)}>
                            <FontAwesomeIcon icon={faArrowRight} />
                        </Link>
                    </section>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default BrandPage;

