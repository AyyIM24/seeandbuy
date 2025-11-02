import React, { useState } from 'react'; // <-- REMOVED useEffect
import { Link, useNavigate } from 'react-router-dom'; // <-- ADDED useNavigate
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart, faArrowRight, faSpinner } from '@fortawesome/free-solid-svg-icons'; // <-- ADDED faSpinner
import Header from '../components/Header';
import Footer from '../components/Footer';
// --- REMOVED apiService ---
import { addToCart } from '../services/cartService'; // <-- ADDED Import

// --- NEW: Page now receives props from App.js ---
const DomsPage = ({user, onLogout, onSearch, products, loading}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 12; 
    const navigate = useNavigate(); 

    // --- REMOVED: const domsProducts = [...] ---
    // --- REMOVED: useEffect to fetch data ---
    // --- REMOVED: state for products, loading, error ---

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
    
    // --- THIS IS THE FIX ---
    // 1. Convert the 'products' OBJECT prop into an ARRAY
    const productList = Object.values(products);
    
    // 2. Filter the ARRAY to ONLY get "Doms" products.
    // We check `product.brand` because the `products` prop is the full list.
    const domsProducts = productList.filter(p => p.brand === 'Doms');
    // --- END OF FIX ---

    // --- Logic now uses the filtered 'domsProducts' list ---
    const totalPages = Math.ceil(domsProducts.length / productsPerPage);
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = domsProducts.slice(indexOfFirstProduct, indexOfLastProduct);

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
            <div className="doms-page-container">
                <div className="header-img">
                    <img src="images/Hero/dom_ban.png" alt="" />
                </div>
                
                <section id="products" className="section-p1">
                    <h3 style={{ fontSize: '40px' }}>Doms Products</h3>
                    
                    {/* --- NEW: Loading and Error states from props --- */}
                    {loading && (
                        <div style={{ textAlign: 'center', padding: '100px', fontSize: '24px' }}>
                            <FontAwesomeIcon icon={faSpinner} spin size="2x" />
                            <p>Loading Products...</p>
                        </div>
                    )}

                    {!loading && currentProducts.length === 0 && (
                        <p style={{textAlign: 'center', padding: '50px', fontSize: '18px'}}>
                            No "Doms" products found for this search.
                         </p>
                    )}

                    {!loading && currentProducts.length > 0 && (
                        <div className="pro-container">
                            {currentProducts.map(product => ( 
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

export default DomsPage;

