import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart, faSpinner, faTrash } from '@fortawesome/free-solid-svg-icons';
import { getWishlist, removeFromWishlist } from '../services/wishlistService';
import { addToCart } from '../services/cartService';

// This is the Product Card component, customized for the Wishlist page
const WishlistProductCard = ({ product, onRemove, onAddToCart }) => {
    const renderStars = (numStars) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(<FontAwesomeIcon key={i} icon={faStar} color={i < numStars ? "gold" : "lightgray"} />);
        }
        return stars;
    };

    if (!product || !product.brand) {
        return null;
    }

    return (
        <div className="pro" style={{ position: 'relative' }}>
            {/* Remove Button */}
            <button
                onClick={() => onRemove(product.id)}
                style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'rgba(255,255,255,0.8)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '30px',
                    height: '30px',
                    cursor: 'pointer',
                    color: 'red',
                    zIndex: 2
                }}
            >
                <FontAwesomeIcon icon={faTrash} />
            </button>
            
            <Link to={`/product/${product.id}`}><img src={product.imageUrl} alt={product.name} /></Link>
            <div className="decs">
                {/* --- FIX 1: Access the .name property of the brand object --- */}
                <span>{product.brand.name}</span>
                
                <h5>{product.name}</h5>
                <div className="star">
                    {renderStars(product.stars || 5)}
                </div>

                {/* --- FIX 2: Format the price --- */}
                <h4>₹{product.price.toFixed(2)}</h4>
            </div>
            {/* Add to Cart Button */}
            <Link to="#" onClick={(e) => { e.preventDefault(); onAddToCart(product.id); }}>
                <FontAwesomeIcon icon={faShoppingCart} className='cart' />
            </Link>
        </div>
    );
};

// --- Main Wishlist Page Component ---
const WishlistPage = ({ user, onLogout, onSearch }) => {
    const [wishlistItems, setWishlistItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const fetchWishlist = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        try {
            setLoading(true);
            const response = await getWishlist();
            setWishlistItems(Array.isArray(response.data) ? response.data : []);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch wishlist:", err);
            setError("Could not load your wishlist. Please try again.");
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWishlist();
    }, [user, navigate]);

    const handleRemoveItem = async (productId) => {
        try {
            const response = await removeFromWishlist(productId);
            setWishlistItems(Array.isArray(response.data) ? response.data : []);
            alert("Item removed from wishlist.");
        } catch (err) {
            console.error("Failed to remove item:", err);
            alert("Could not remove item. Please try again.");
        }
    };

    const handleAddToCart = async (productId) => {
        if (!user) {
            alert("Please log in to add items to your cart.");
            navigate('/login');
            return;
        }
        try {
            await addToCart(productId, 1);
            alert("Product added to cart!");
            // Optionally remove from wishlist after adding to cart
            // await handleRemoveItem(productId);
        } catch (err) {
            console.error("Failed to add to cart:", err);
            alert("Failed to add product to cart. Please try again.");
        }
    };

    return (
        <div>
            <Header user={user} onLogout={onLogout} onSearch={onSearch} />
            
            <section id="products" className="section-p1" style={{minHeight: '60vh'}}>
                <h3 style={{ fontSize: '40px',marginTop:'50px' }}>My Wishlist</h3>
                
                {loading && (
                    <div style={{ textAlign: 'center', padding: '100px', fontSize: '24px' }}>
                        <FontAwesomeIcon icon={faSpinner} spin size="2x" />
                        <p>Loading Your Wishlist...</p>
                    </div>
                )}
                
                {error && (
                    <div style={{ textAlign: 'center', padding: '100px', color: 'red' }}>
                        <p>{error}</p>
                    </div>
                )}

                {!loading && !error && wishlistItems.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '50px', fontSize: '18px' }}>
                        <p>Your wishlist is empty.</p>
                        <Link to="/" className="normal" style={{textDecoration: 'none', marginTop: '20px', display: 'inline-block'}}>Start Shopping</Link>
                    </div>
                )}

                {!loading && !error && wishlistItems.length > 0 && (
                    <div className="pro-container">
                        {wishlistItems.map(product => (
                            <WishlistProductCard 
                                key={product.id} 
                                product={product} 
                                onRemove={handleRemoveItem}
                                onAddToCart={handleAddToCart}
                            />
                        ))}
                    </div>
                )}
            </section>
            
            <Footer />
        </div>
    );
};

export default WishlistPage;