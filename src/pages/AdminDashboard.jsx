import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
// --- 1. IMPORT THE NEW FORM AND API ---
import AddProductForm from '../components/AddProductForm'; 
import apiService from '../services/apiService';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner, faTrash } from '@fortawesome/free-solid-svg-icons';

const AdminDashboard = ({ user, onLogout, onSearch }) => {
    const navigate = useNavigate();

    // --- 2. STATE FOR PRODUCTS ---
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // --- FIX: Check user.role, not user.username ---
    const isAdmin = user?.role === 'ADMIN';

    // --- 3. FUNCTION TO FETCH ALL PRODUCTS ---
    const fetchProducts = async () => {
        try {
            setLoading(true);
            // --- FIX: Removed /api prefix ---
            const response = await apiService.get('/products'); // Public endpoint
            // Sort by ID to show newest first
            const sortedProducts = response.data.sort((a, b) => b.id - a.id);
            setProducts(sortedProducts);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch products:", err);
            setError("Failed to load products.");
            setLoading(false);
        }
    };
    
    // --- 4. FETCH PRODUCTS ON LOAD ---
    useEffect(() => {
        if (!isAdmin) {
            navigate('/');
        } else {
            fetchProducts();
        }
    }, [isAdmin, navigate]);
    
    // --- 5. DELETE HANDLER ---
    const handleDeleteProduct = async (productId) => {
        if (window.confirm("Are you sure you want to delete this product? This cannot be undone.")) {
            try {
                // --- FIX: Removed /api prefix ---
                await apiService.delete(`/admin/products/${productId}`);
                alert("Product deleted successfully.");
                fetchProducts(); // Refresh the list
            } catch (err) {
                console.error("Failed to delete product:", err);
                alert(err.response?.data?.message || "Failed to delete product.");
            }
        }
    };
    
    if (!isAdmin) {
        return null; // Render nothing while redirecting
    }

    return (
        <div>
            {/* --- NEW: Injected CSS for the product table --- */}
            <style>{`
                .admin-container {
                    display: flex;
                    flex-direction: column;
                    gap: 40px;
                }
                .admin-section {
                    width: 100%;
                }
                .product-table-wrapper {
                    overflow-x: auto; /* Allow horizontal scroll on small screens */
                }
                .product-table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 14px;
                }
                .product-table th, .product-table td {
                    border: 1px solid #ddd;
                    padding: 10px;
                    text-align: left;
                    vertical-align: middle;
                }
                .product-table th {
                    background-color: #f0f0f0;
                    font-weight: 600;
                }
                .product-table tr:nth-child(even) {
                    background-color: #f9f9f9;
                }
                .product-table img {
                    width: 60px;
                    height: 60px;
                    object-fit: cover;
                    border-radius: 5px;
                }
                .delete-btn {
                    background: none;
                    border: none;
                    color: red;
                    cursor: pointer;
                    font-size: 16px;
                }
                .delete-btn:hover {
                    color: darkred;
                }
            `}</style>

            <Header user={user} onLogout={onLogout} onSearch={onSearch} />
            <div className="section-p1" id="admin-dashboard">
                <div className="admin-container">
                    
                    <div className="admin-section" id="welcome-section">
                        <h1 style={{fontSize: '30px', marginBottom: '20px'}}>Admin Dashboard</h1>
                        <p style={{fontSize: '18px', color: '#555'}}>Welcome, {user.name}!</p>
                    </div>

                    {/* --- 6. ADD PRODUCT FORM --- */}
                    <div className="admin-section" id="add-product-section">
                        <AddProductForm onProductAdded={fetchProducts} />
                    </div>

                    {/* --- 7. EXISTING PRODUCTS LIST --- */}
                    <div className="admin-section" id="product-list-section">
                        <h2 style={{fontSize: '24px', marginBottom: '15px'}}>Existing Products ({products.length})</h2>
                        {error && <p style={{color: 'red'}}>{error}</p>}
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '20px' }}>
                                <FontAwesomeIcon icon={faSpinner} spin size="2x" />
                            </div>
                        ) : (
                            <div className="product-table-wrapper">
                                <table className="product-table">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Image</th>
                                            <th>Name</th>
                                            <th>Brand</th>
                                            <th>Category</th>
                                            <th>Price</th>
                                            <th>Stock</th>
                                            <th>Delete</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map(product => (
                                            <tr key={product.id}>
                                                <td>{product.id}</td>
                                                <td><img src={product.imageUrl} alt={product.name} /></td>
                                                <td>{product.name}</td>
                                                <td>{product.brand.name}</td>
                                                <td>{product.category.name}</td>
                                                <td>₹{product.price}</td>
                                                <td>{product.stockQuantity}</td>
                                                <td>
                                                    <button 
                                                        className="delete-btn"
                                                        onClick={() => handleDeleteProduct(product.id)}
                                                        aria-label={`Delete ${product.name}`}
                                                    >
                                                        <FontAwesomeIcon icon={faTrash} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AdminDashboard;

