import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; 
import { faStar, faShoppingCart, faTruck, faShieldHalved } from '@fortawesome/free-solid-svg-icons'; 


// Function to render star icons using Font Awesome
const StarRating = ({ rating }) => {
  const stars = [];
  const numericRating = Number(rating);
  for (let i = 0; i < 5; i++) {
    stars.push(
      <FontAwesomeIcon
        key={i}
        icon={faStar}
        className={`w-4 h-4 text-sm inline-block mr-0.5 ${i < numericRating ? 'text-yellow-500' : 'text-gray-300'}`}
        style={{ color: i < numericRating ? 'gold' : 'lightgray' }}
      />
    );
  }
  return <div className="flex items-center space-x-1">{stars} (124 Reviews)</div>;
};

// --- SINGLE PRODUCT PAGE COMPONENT ---

const ProductDetailPage = ({ productData, onAddToCart }) => {
  const { productId } = useParams();
  
  // Fetch product based on URL parameter
  const product = productData[productId];

  // Fallback if product data is missing
  if (!product) {
    return (
        <div>
            <Header />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center" style={{marginTop: '20px', minHeight: '50vh'}}>
                <h1 className="text-4xl font-bold text-red-600 mb-4" style={{fontSize: '30px', color: 'red'}}>Product Not Found</h1>
                <p className="text-lg text-gray-700" style={{fontSize: '20px', color: '#555'}}>The product ID **{productId}** could not be loaded. Please check the URL or return home.</p>
                <Link to="/" style={{display: 'inline-block', marginTop: '20px', padding: '10px 20px', backgroundColor: '#333', color: 'white', borderRadius: '5px', textDecoration: 'none'}}>
                    Go to Home Page
                </Link>
            </div>
            <Footer />
        </div>
    );
  }
  
  // Initialize state with product details
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(product.image || (product.thumbnailImages && product.thumbnailImages[0])); // Use product.image or first thumbnail

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = 'https://placehold.co/400x400/CCCCCC/000000?text=Product+Image';
  };

  const handleThumbnailClick = (image) => {
    setMainImage(image);
  };

  const handleAddToCart = () => {
      onAddToCart({ ...product, quantity: quantity }); 
      console.log(`Added ${quantity} x ${product.name} to cart!`);
  };
  
  // Ensure product details and related products arrays exist for stability
  const productDetails = product.details || [];
  const productRelated = product.relatedProducts || [];
  const productThumbnails = product.thumbnailImages || [];


  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <nav className="text-sm mb-6 text-gray-500">
          <Link to="/" className="hover:text-red-500">Home</Link> / Featured Products / <span className="font-semibold text-gray-700">{product.name}</span>
        </nav>

        {/* Product Detail Section (using styles.css IDs) */}
        <section id="prodetails">
          
          {/* Image Gallery (Left Side) */}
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
            
            {/* Conditional check: Only show thumbnails if data is present */}
            {productThumbnails.length > 0 && (
                <div 
                    className="small-img-group"
                    // --- FINAL FIX FOR THUMBNAIL LAYOUT: Ensures they show in a row ---
                    style={{display: 'flex', justifyContent: 'space-between'}} 
                    // --- END FIX ---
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

          {/* Product Info (Right Side) */}
          <div className="sindle-pro-details">
            <h6>Home / {product.brand || "Product"}</h6>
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
              
              <button
                onClick={handleAddToCart}
                className="normal"
              >
                <FontAwesomeIcon icon={faShoppingCart} className="mr-2" />
                Add to Cart
              </button>
            </div>

            {/* Delivery/Service Guarantees */}
            <div className="mt-8 pt-6 border-t border-gray-200 space-y-4">
                <div className="flex items-center space-x-3 text-gray-700">
                    <FontAwesomeIcon icon={faTruck} className="text-red-500 w-6 h-6" />
                    <p className="font-semibold">Free Delivery</p>
                    <span className="text-sm text-gray-500">(All over India)</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                    <FontAwesomeIcon icon={faShieldHalved} className="text-red-500 w-6 h-6" />
                    <p className="font-semibold">30-Day Replacement</p>
                    <span className="text-sm text-gray-500">(Applicable on manufacturing defects)</span>
                </div>
            </div>
            
            <h4 style={{fontSize: '25px', marginTop: '20px', marginBottom: '10px'}}>Product Description</h4>
            <span style={{lineHeight: '1.5em'}}>{product.description}</span>
              <br /><br />

            {/* Safety check ensures this only renders if data exists */}
            {productDetails.length > 0 && (
                <>
                    <h2 className="text-2xl font-bold text-gray-800 border-b pb-3 mb-6">Key Features</h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-600">
                        {productDetails.map((detail, index) => (
                            <li key={index} className="pl-2">{detail}</li>
                        ))}
                    </ul>
                </>
            )}

          </div>
        </section>
        
        {/* Related Products Section */}
        {/* Safety check ensures this renders if there is at least one related product */}
        {productRelated.length > 0 && (
            <section className='f_p' style={{marginTop: '40px'}}>
                <h3>RELATED PRODUCTS</h3>
                <div className="kk">
                    {productRelated.map((related, index) => (
                        <div key={index} className="mm">
                            <div className="bb">
                                <img 
                                    src={productData[related.id]?.image || related.image || 'https://placehold.co/200x200/CCCCCC/000000?text=Related'}
                                    alt={related.name} 
                                    className="cc" 
                                    onError={handleImageError}
                                />
                            </div>
                            <h5 className="dd">{productData[related.id]?.brand || related.brand || 'Product'}</h5>
                            <h4 className="ee">{related.name}</h4>
                            <p className="ff">₹{related.price.toLocaleString('en-IN')}</p>
                            <Link to={`/product/${related.id}`} 
                                className="gg">
                                View Product
                            </Link>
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
