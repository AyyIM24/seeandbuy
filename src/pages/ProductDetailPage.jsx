import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; 
import { faStar, faShoppingCart, faSpinner, faUserCircle,faHeart } from '@fortawesome/free-solid-svg-icons'; 
import { addToCart } from '../services/cartService';
import { getWishlist, removeFromWishlist } from '../services/wishlistService';
import apiService from '../services/apiService'; // <-- This service will be used

// --- Reusable StarRating (can be 0-5) ---
const StarRating = ({ rating }) => {
  const stars = [];
  const numericRating = Number(rating);
  for (let i = 0; i < 5; i++) {
    stars.push(
      <FontAwesomeIcon
        key={i}
        icon={faStar}
        style={{ color: i < numericRating ? 'gold' : 'lightgray' }}
      />
    );
  }
  return <div className="flex items-center space-x-1">{stars}</div>;
};

// --- NEW: ReviewForm Component ---
const ReviewForm = ({ productId, onReviewSubmitted }) => {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!comment) {
            setError('Please write a comment.');
            return;
        }
        setError('');
        setSubmitting(true);
        
        try {
            // POST /api/products/{productId}/reviews
            await apiService.post(`/products/${productId}/reviews`, {
                rating: parseInt(rating),
                comment
            });
            setSubmitting(false);
            setComment('');
            setRating(5);
            onReviewSubmitted(); // Tell the parent to re-fetch reviews
        } catch (err) {
            console.error("Failed to submit review:", err);
            setError(err.response?.data?.message || "Failed to submit review.");
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="review-form" style={{marginTop: '20px', background: '#f9f9f9', padding: '20px', borderRadius: '8px'}}>
            <h3 style={{fontSize: '20px', marginTop: 0}}>Add Your Review</h3>
            {error && <p style={{color: 'red'}}>{error}</p>}
            
            <div className="form-group" style={{marginBottom: '15px'}}>
                <label style={{display: 'block', marginBottom: '5px'}}>Your Rating:</label>
                <select 
                    value={rating} 
                    onChange={(e) => setRating(e.target.value)} 
                    className="checkout-input"
                    style={{padding: '10px'}}
                >
                    <option value="5">5 Stars (Excellent)</option>
                    <option value="4">4 Stars (Good)</option>
                    <option value="3">3 Stars (Average)</option>
                    <option value="2">2 Stars (Fair)</option>
                    <option value="1">1 Star (Poor)</option>
                </select>
            </div>

            <div className="form-group" style={{marginBottom: '15px'}}>
                <label style={{display: 'block', marginBottom: '5px'}}>Your Comment:</label>
                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Write your review here..."
                    className="checkout-input"
                    style={{height: '100px', fontFamily: 'inherit'}}
                    required
                />
            </div>
            
            <button type="submit" className="normal" disabled={submitting}>
                {submitting ? <><FontAwesomeIcon icon={faSpinner} spin /> Submitting...</> : 'Submit Review'}
            </button>
        </form>
    );
};


// --- SINGLE PRODUCT PAGE COMPONENT ---
const ProductDetailPage = ({ user, onLogout, onSearch }) => {
  const { productId } = useParams();
  const navigate = useNavigate(); 

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // --- NEW: State for Reviews ---
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(null);

  // --- NEW: Function to fetch reviews ---
  const fetchReviews = async () => {
    try {
        setLoadingReviews(true);
        // GET /api/products/{productId}/reviews
        const response = await apiService.get(`/products/${productId}/reviews`);
        setReviews(response.data);
        setLoadingReviews(false);
    } catch (err) {
        console.error("Failed to fetch reviews:", err);
        setLoadingReviews(false); // Don't show an error, just an empty list
    }
  };

  // Effect to fetch the main product
  useEffect(() => {
    const fetchProduct = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await apiService.get(`/products/${productId}`);
            const productData = response.data;

            setProduct({
                ...productData,
                price: `₹${productData.price.toFixed(2)}`,
                brand: productData.brand ? productData.brand.name : 'N/A',
                category: productData.category ? productData.category.name : 'N/A', 
                stars: productData.stars || 5, 
                thumbnailImages: productData.thumbnailImages || [productData.imageUrl, productData.imageUrl],
                details: productData.details || [productData.description],
                relatedProducts: productData.relatedProducts || [], 
            });
            setMainImage(productData.imageUrl);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch product:", err);
            setError("Product not found.");
            setLoading(false);
        }
    };
    
    fetchProduct();
    fetchReviews(); // Also fetch reviews
  }, [productId]); 


  // --- (Handlers: handleImageError, handleThumbnailClick, handleAddToCart) ---
  const handleImageError = (e) => { 
      e.target.src = 'https://placehold.co/600x600/eee/ccc?text=Image+Not+Found';
  };
  const handleThumbnailClick = (image) => { 
      setMainImage(image);
  };
  const handleAddToCart = async () => {
      if (!user) {
          alert("Please log in to add items to your cart.");
          navigate('/login');
          return;
      }
      try {
          await addToCart(product.id, quantity);
          alert(`Added ${quantity} x ${product.name} to cart!`);
      } catch (err) {
          console.error("Failed to add to cart:", err);
          alert("Failed to add product to cart. Please try again.");
      }
  };
  

  // --- THIS FUNCTION IS NOW FIXED ---
  const handleAddToWishlist = async () => {
    if (!user) {
        alert("Please log in to save items to your wishlist.");
        navigate('/login');
        return;
    }
    try {
        // FIX 1: Use apiService to make the POST request
        // The endpoint is /api/wishlist/add and it takes productId as a RequestParam
        await apiService.post(`/wishlist/add?productId=${product.id}`);
        
        alert("Product added to your wishlist!");
        
        // TODO: You could also update the heart icon state here (e.g., set to 'filled')
        
    } catch (err) {
        console.error("Failed to add to wishlist:", err);
        
        // FIX 2: Check the error status from the backend
        if (err.response && err.response.status === 409) {
            // 409 Conflict means it's already there
            alert(err.response.data || "This item is already in your wishlist.");
        } else {
            // Handle all other errors (e.g., 500, network error)
            alert("Failed to add product to wishlist. Please try again later.");
        }
    }
  };
  // --- END OF FIX ---


  const productThumbnails = product?.thumbnailImages || [];

  // --- RENDER STATES ---
  if (loading) {
    return <div><Header user={user} onLogout={onLogout} onSearch={onSearch} /><p style={{textAlign: 'center', padding: '50px'}}>Loading product...</p><Footer /></div>
  }
  if (error || !product) {
    return (
        <div>
            <Header user={user} onLogout={onLogout} onSearch={onSearch} />
            <div style={{marginTop: '20px', minHeight: '50vh', textAlign: 'center', padding: '50px'}}>
                <h1 style={{fontSize: '30px', color: 'red'}}>Product Not Found</h1>
                <p style={{fontSize: '20px', color: '#555'}}>The product ID "{productId}" could not be loaded.</p>
                <Link to="/" className="normal" style={{textDecoration: 'none'}}>
                    Go to Home Page
                </Link>
            </div>
            <Footer />
        </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header user={user} onLogout={onLogout} onSearch={onSearch} />
      
      {/* --- Injected CSS for Review Section --- */}
      <style>{`
        .review-section {
            margin-top: 60px;
            padding-top: 30px;
            border-top: 1px solid #e1e1e1;
        }
        .review-item {
            display: flex;
            gap: 15px;
            border-bottom: 1px solid #eee;
            padding-bottom: 20px;
            margin-bottom: 20px;
        }
        .review-avatar {
            font-size: 36px;
            color: #ccc;
        }
        .review-body {
            flex: 1;
        }
        .review-header {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 5px;
        }
        .review-header strong {
            font-size: 16px;
        }
        .review-date {
            font-size: 12px;
            color: #888;
        }
        .review-comment {
            font-size: 15px;
            color: #333;
            line-height: 1.5;
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" style={{maxWidth: '1200px', margin: '0 auto'}}>
        <nav className="text-sm mb-6 text-gray-500">
          <Link to="/" className="hover:text-red-500">Home</Link> / {product.category} / <span className="font-semibold text-gray-700">{product.name}</span>
        </nav>

        <section id="prodetails">
          
          <div className="single-pro-image">
            <div className="aspect-square mb-4 rounded-3xl overflow-hidden border border-gray-200 shadow-lg">
              <img
                id="MainImg"
                src={mainImage}
                alt={product.name}
                className="w-full h-full object-contain"
                onError={handleImageError}
                style={{ borderRadius: '24px' }}
              />
            </div>
            {productThumbnails.length > 0 && (
                <div 
                    className="small-img-group"
                    style={{display: 'flex', justifyContent: 'space-between'}} 
                >
                  {productThumbnails.map((img, index) => (
                    <div
                      key={index}
                      className="small-img-col"
                      onClick={() => handleThumbnailClick(img)}
                      style={{ cursor: 'pointer', border: mainImage === img ? '2px solid #06B8F8' : '2px solid transparent', borderRadius: '7px' }}
                    >
                      <img
                        src={img}
                        alt={`${product.name} thumbnail ${index + 1}`}
                        style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '7px' }}
                        onError={handleImageError}
                      />
                    </div>
                  ))}
                </div>
            )}
          </div>

          
          <div className="sindle-pro-details">
            <h6>Home / {product.category}</h6>
            <h4>{product.name}</h4>
            <div className="mb-4 flex items-center space-x-2">
                <StarRating rating={product.stars} />
            </div>
            <h2 className='text-3xl font-bold text-red-600 mb-6'>{product.price}</h2>
            <div className="mb-6 flex space-x-4 items-center">
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="p-2 border border-gray-300 rounded-lg text-lg text-center w-20"
                min="1"
              />
              <button onClick={handleAddToCart} className="normal">
                <FontAwesomeIcon icon={faShoppingCart} className="mr-2" />
                Add to Cart
              </button>

              <button
                onClick={handleAddToWishlist}
                className="normal"
                style={{marginLeft:'20px'}}
                title="Add to Wishlist"
              >
                <FontAwesomeIcon icon={faHeart} />
              </button>

            </div>
            <h4 style={{fontSize: '25px', marginTop: '20px', marginBottom: '10px'}}>Product Description</h4>
            <span style={{lineHeight: '1.5em'}}>{product.description || "No description available for this product."}</span>
              <br /><br />
            {product.features && (
                <>
                    <h4 style={{fontSize: '25px', marginTop: '10px', marginBottom: '10px'}}>Features</h4>
                    <span style={{lineHeight: '1.5em'}}>{product.features || "No features listed."}</span>
                </>
            )}
          </div>
        </section>
        
        {/* --- NEW: CUSTOMER REVIEWS SECTION --- */}
        <section className="review-section"style={{backgroundColor:"rgb(242, 255, 253)",padding:"20px 20px",margin:"20px -60px",borderRadius:"10px"}}>
            <h2 style={{fontSize: '28px'}}>Customer Reviews</h2>
            
            {/* --- ADD REVIEW FORM (Only show if logged in) --- */}
            {user ? (
                <ReviewForm productId={productId} onReviewSubmitted={fetchReviews} />
            ) : (
                <p style={{marginTop: '20px', background: '#f0f0f0', padding: '15px', borderRadius: '10px'}}>
                    Please <Link to="/login" style={{color: '#088178', fontWeight: 'bold'}}>log in</Link> to add a review.
                </p>
            )}

            {/* --- REVIEW LIST --- */}
            <div className="review-list" style={{marginTop: '30px'}}>
                {loadingReviews && <p>Loading reviews...</p>}
                {!loadingReviews && reviews.length === 0 && (
                    <p>No reviews yet. Be the first to add one!</p>
                )}
                {!loadingReviews && reviews.map(review => (
                    <div key={review.id} className="review-item">
                        <div className="review-avatar">
                            <FontAwesomeIcon icon={faUserCircle} />
                        </div>
                        <div className="review-body">
                            <div className="review-header">
                                <strong>{review.userName}</strong>
                                <span className="review-date">
                                    {new Date(review.reviewDate).toLocaleDateString()}
                                </span>
                            </div>
                            <StarRating rating={review.rating} />
                            <p className="review-comment" style={{marginTop: '10px'}}>
                                {review.comment}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
        
        {/* --- RELATED PRODUCTS SECTION --- */}
        {product.relatedProducts && product.relatedProducts.length > 0 && (
            <section id="products" className="section-p1" style={{paddingTop: '60px'}}>
                <h3 style={{fontSize: '35px', textAlign: 'center'}}>You May Also Like</h3>
                <div className="pro-container">
                    {product.relatedProducts.map(related => (
                        <div className="pro" key={related.id}>
                            <Link to={`/product/${related.id}`}>
                                <img src={related.imageUrl} alt={related.name} onError={handleImageError} />
                            </Link>
                            <div className="decs">
                                <span>{related.brand ? related.brand.name : 'N/A'}</span>
                                <h5>{related.name}</h5>
                                <div className="star">
                                    <StarRating rating={related.stars || 5} />
                                </div>
                                <h4>₹{related.price.toFixed(2)}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        )}
      </div>

      <Footer />
    </div>
  );
};
export default ProductDetailPage;