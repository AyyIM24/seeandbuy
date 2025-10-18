import React, { useState } from 'react';

const AddProductForm = ({ onAddProduct }) => {
    const [productDetails, setProductDetails] = useState({
        id: '',
        name: '',
        price: '',
        image: '',
        brand: '',
        stars: 5,
        description: '',
        category: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProductDetails(prevDetails => ({
            ...prevDetails,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Basic validation
        if (!productDetails.id || !productDetails.name || !productDetails.price || !productDetails.image) {
            alert("Please fill in all required fields: ID, Name, Price, and Image URL.");
            return;
        }

        // Add the new product
        onAddProduct(productDetails);
        alert(`Product "${productDetails.name}" added successfully!`);

        // Reset form after submission
        setProductDetails({
            id: '',
            name: '',
            price: '',
            image: '',
            brand: '',
            stars: 5,
            description: '',
            category: ''
        });
    };

    return (
        <form onSubmit={handleSubmit} className="add-product-form">
            <h2 style={{fontSize: '25px'}}>Add New Product</h2>
            
            <label htmlFor="id">Product ID (e.g., 'new-item-1'):</label>
            <input type="text" id="id" name="id" value={productDetails.id} onChange={handleChange} required />
            
            <label htmlFor="name">Product Name:</label>
            <input type="text" id="name" name="name" value={productDetails.name} onChange={handleChange} required />

            <label htmlFor="price">Price (e.g., '₹500'):</label>
            <input type="text" id="price" name="price" value={productDetails.price} onChange={handleChange} required />
            
            <label htmlFor="image">Image URL (e.g., '/products/new/image.png'):</label>
            <input type="text" id="image" name="image" value={productDetails.image} onChange={handleChange} required />
            
            <label htmlFor="brand">Brand:</label>
            <input type="text" id="brand" name="brand" value={productDetails.brand} onChange={handleChange} />
            
            <label htmlFor="category">Category:</label>
            <input type="text" id="category" name="category" value={productDetails.category} onChange={handleChange} />

            <label htmlFor="stars">Stars (1-5):</label>
            <input type="number" id="stars" name="stars" value={productDetails.stars} onChange={handleChange} min="1" max="5" />
            
            <label htmlFor="description">Description:</label>
            <textarea id="description" name="description" value={productDetails.description} onChange={handleChange}></textarea>
            
            <button type="submit" className="normal add-product-submit-btn">Add Product</button>
        </form>
    );
};

export default AddProductForm;