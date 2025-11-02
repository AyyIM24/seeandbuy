import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

// This prop will be a function from AdminDashboard to refresh the product list
const AddProductForm = ({ onProductAdded }) => {
    // State for the form fields
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [stockQuantity, setStockQuantity] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [brandId, setBrandId] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [features, setFeatures] = useState('');

    // State for the dropdowns
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    
    // State for loading and errors
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    // Fetch categories and brands for the dropdowns when the component mounts
    useEffect(() => {
        const fetchDropdownData = async () => {
            try {
                setLoading(true);
                // These are admin-only routes, apiService will send the token
                const [catResponse, brandResponse] = await Promise.all([
                    apiService.get('/admin/categories'), // <--- FIX: Removed /api
                    apiService.get('/admin/brands') // <--- FIX: Removed /api
                ]);
                setCategories(catResponse.data);
                setBrands(brandResponse.data);
                
                // Set default selection
                if (catResponse.data.length > 0) {
                    setCategoryId(catResponse.data[0].id);
                }
                if (brandResponse.data.length > 0) {
                    setBrandId(brandResponse.data[0].id);
                }
                setLoading(false);
            } catch (err) {
                console.error("Failed to load categories or brands", err);
                setError("Failed to load form data. Check console.");
                setLoading(false);
            }
        };
        fetchDropdownData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);

        const productData = {
            name,
            description,
            price: parseFloat(price),
            stockQuantity: parseInt(stockQuantity),
            categoryId: parseInt(categoryId),
            brandId: parseInt(brandId),
            imageUrl,
            features
        };

        try {
            // POST to the admin-only endpoint
            await apiService.post('/admin/products', productData); // <--- FIX: Removed /api
            alert('Product added successfully!');
            
            // Clear the form
            setName('');
            setDescription('');
            setPrice('');
            setStockQuantity('');
            setImageUrl('');
            setFeatures('');
            
            // Call the prop to refresh the product list in the parent
            if (onProductAdded) {
                onProductAdded();
            }
            
        } catch (err) {
            console.error("Failed to add product:", err);
            setError(err.response?.data?.message || "Failed to add product. Please check all fields.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '20px' }}>
                <FontAwesomeIcon icon={faSpinner} spin size="2x" />
                <p>Loading Product Form...</p>
            </div>
        );
    }
    
    // Using your existing .checkout-form styles for consistency
    return (
        <form onSubmit={handleSubmit} className="checkout-form" style={{background: '#f9f9f9', padding: '20px', borderRadius: '8px', border: '1px solid #e1e1e1'}}>
            <h2 style={{textAlign: 'center', fontSize: '24px', marginTop: 0}}>Add New Product</h2>
            {error && <p className="checkout-error" style={{color: 'red', background: '#fff0f0', border: '1px solid red', padding: '10px', borderRadius: '5px'}}>{error}</p>}

            <label>Product Name:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="checkout-input" />

            <div className="form-group-row" style={{display: 'flex', gap: '15px'}}>
                <div style={{flex: 1}}>
                    <label>Price (₹):</label>
                    <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required className="checkout-input" />
                </div>
                <div style={{flex: 1}}>
                    <label>Stock Quantity:</label>
                    <input type="number" value={stockQuantity} onChange={(e) => setStockQuantity(e.target.value)} required className="checkout-input" />
                </div>
            </div>

            <div className="form-group-row" style={{display: 'flex', gap: '15px'}}>
                <div style={{flex: 1}}>
                    <label>Category:</label>
                    <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required className="checkout-input">
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>
                <div style={{flex: 1}}>
                    <label>Brand:</label>
                    <select value={brandId} onChange={(e) => setBrandId(e.target.value)} required className="checkout-input">
                        {brands.map(brand => (
                            <option key={brand.id} value={brand.id}>{brand.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <label>Image URL:</label>
            <input type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="e.g., /products/MyImage.png" className="checkout-input" />
            
            <label>Description:</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="checkout-input" style={{height: '80px', fontFamily: 'inherit'}} />
            
            <label>Features:</label>
            <textarea value={features} onChange={(e) => setFeatures(e.target.value)} className="checkout-input" style={{height: '80px', fontFamily: 'inherit'}} />

            <button type="submit" className="normal checkout-submit-btn" disabled={submitting}>
                {submitting ? <><FontAwesomeIcon icon={faSpinner} spin /> Adding Product...</> : 'Add Product'}
            </button>
        </form>
    );
};

export default AddProductForm;


