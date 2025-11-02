import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ElectronicsPage from './pages/ElectronicsPage';
import CartPage from './pages/CartPage';
import ProductDetailPage from './pages/ProductDetailPage'; 
import CheckoutPage from './pages/CheckoutPage'; 
import YourAccountPage from './pages/YourAccountPage'; 
import YourOrdersPage from './pages/YourOrdersPage'; 
import AdminDashboard from './pages/AdminDashboard'; 
import AboutUsPage from './pages/AboutUsPage';
import ContactPage from './pages/ContactPage';
import StationeryPage from './pages/StationeryPage'; 
import ToysPage from './pages/ToysPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage'; 
import ResetPasswordPage from './pages/ResetPasswordPage'; 
import BrandPage from './pages/BrandPage'; 
import TodaysDeal from './pages/TodaysDeal';
import WishlistPage from './pages/WishlistPage';
import './styles.css';

import { loginUser, logoutUser, getCurrentUser } from './services/authservice';

import apiService from './services/apiService';
import TodaysDealPage from './pages/TodaysDeal';


const NavigationHandler = ({ setAppNavigate }) => {
    const navigate = useNavigate();
    useEffect(() => {
        setAppNavigate(() => navigate); 
    }, [navigate, setAppNavigate]);
    return null;
};

const SearchClearer = ({ onSearch, productSearchQuery }) => {
    const location = useLocation();
    const [lastPath, setLastPath] = useState(location.pathname);

    useEffect(() => {
        // Only clear search if the path changes
        if (location.pathname !== lastPath) {
            // Check if a search is active
            if (productSearchQuery) {
                // This navigation was manual (a Link click), so clear the search.
                onSearch(''); 
            }
            setLastPath(location.pathname);
        }
    }, [location.pathname, onSearch, lastPath, productSearchQuery]);
    
    return null;
};
// --- END OF HELPER COMPONENTS ---


// We create a component for logout logic so we can use hooks
const LogoutHandler = ({ onLogout }) => {
    const navigate = useNavigate();
    useEffect(() => {
        onLogout(); // Call the logout function from App
        navigate('/login'); // Redirect to login
    }, [onLogout, navigate]);
    return null;
};

function App() {
    const [user, setUser] = useState(getCurrentUser()); 
    const [products, setProducts] = useState({}); // This is an OBJECT (map)
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [productSearchQuery, setProductSearchQuery] = useState('');
    
    // --- STATE FOR NAVIGATION ---
    // This will be set by the NavigationHandler component
    const [appNavigate, setAppNavigate] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoadingProducts(true);
            try {
                // This is the global search fetcher.
                // It fetches based on the search query.
                const response = await apiService.get('/products', {
                    params: { search: productSearchQuery || null } 
                });
                
                const productArray = Array.isArray(response.data) 
                    ? response.data 
                    : response.data.content;

                // --- We store products as an OBJECT (map) ---
                const productMap = productArray.reduce((acc, product) => {
                    // Safety check for product and brand/category
                    if (product && product.brand && product.category) {
                        
                        // --- THIS IS THE FIX for broken images ---
                        // Ensure all image URLs start with a /
                        const imageUrl = product.imageUrl && !product.imageUrl.startsWith('/') 
                            ? '/' + product.imageUrl 
                            : product.imageUrl;
                        // --- END OF FIX ---

                        acc[product.id] = {
                            ...product,
                            price: `₹${product.price.toFixed(2)}`,
                            brand: product.brand.name, // Flatten object
                            category: product.category.name, // Flatten object
                            stars: product.stars || 5, 
                            imageUrl: imageUrl, // <-- Use the fixed URL
                            thumbnailImages: [imageUrl, imageUrl], // <-- Use the fixed URL
                            details: [product.description],
                            relatedProducts: product.relatedProducts || [],
                        };
                    }
                    return acc;
                }, {});

                setProducts(productMap);
                setLoadingProducts(false);
            } catch (err) {
                console.error("Failed to fetch products:", err);
                setLoadingProducts(false);
            }
        };

        fetchProducts();
    }, [productSearchQuery]); // Re-fetches whenever the search query changes

    const handleLogin = async (credentials) => {
        try {
            const userData = await loginUser(credentials);
            setUser(userData);
        } catch (error) {
            throw error;
        }
    };

    const handleLogout = () => {
        logoutUser();
        setUser(null);
    };
    
    // --- THIS IS THE "REAL FUNCTIONALITY" YOU WANTED ---
    const handleSearch = (query) => {
        const lowerQuery = query.toLowerCase();

        // This is the most important part: set the search query *first*
        // This will trigger the useEffect to fetch the right products.
        setProductSearchQuery(query);

        // If we have the navigate function, we can do smart redirects
        if (appNavigate) {
            
            // --- FIX: CATEGORY RULES ARE NOW FIRST ---
            if (lowerQuery.includes('toy')) {
                appNavigate('/toys');
            } else if (lowerQuery.includes('electronic')) {
                appNavigate('/electronics');
            } else if (lowerQuery.includes('stationery')) {
                appNavigate('/stationary');
            }
            // --- END OF CATEGORY FIX ---

            // --- YOUR BRAND RULES ---
            else if (lowerQuery.includes('doms')) {
                appNavigate('/brand/Doms');
            } else if (lowerQuery.includes('samsung')) {
                appNavigate('/brand/Samsung');
            } else if (lowerQuery.includes('apsara')) {
                appNavigate('/brand/Apsara');
            } else if (lowerQuery.includes('hauser')) {
                appNavigate('/brand/Hauser');
            } else if (lowerQuery.includes('faber-castell')) {
                appNavigate('/brand/Faber-Castell');
            } else if (lowerQuery.includes('hot wheels')) {
                appNavigate('/brand/Hot%20Wheels'); // %20 is a space
            } else if (lowerQuery.includes('hamleys')) {
                appNavigate('/brand/Hamleys');
            } else if (lowerQuery.includes('barbie')) {
                appNavigate('/brand/Barbie');
            } else if (lowerQuery.includes('lego')) { // <-- FIX: Added 'lego'
                appNavigate('/brand/LEGO');
            } else if (lowerQuery.includes('disney')) {
                appNavigate('/brand/Disney');
            } else if (lowerQuery.includes('noise')) {
                appNavigate('/brand/Noise');
            } else if (lowerQuery.includes('apple')) {
                appNavigate('/brand/Apple');
            } else if (lowerQuery.includes('boat')) {
                appNavigate('/brand/boAt');
            } else if (lowerQuery.includes('sony')) {
                appNavigate('/brand/Sony');
            } else if (lowerQuery.includes('daikin')) {
                appNavigate('/brand/Daikin');
            } else if (lowerQuery.includes('philips')) {
                appNavigate('/brand/Philips');
            } else if (lowerQuery.includes('haier')) {
                appNavigate('/brand/Haier');
            }
            // If no rule matches, it will just search on the current page.
        }
    };

    // This is called by AdminDashboard to force a refresh
    const onAddProduct = () => {
       setProductSearchQuery(prev => prev === '' ? ' ' : '');
    };

    const commonProps = {
        user,
        onLogout: handleLogout,
        onSearch: handleSearch
    };

    return (
        <Router>
            {/* These components are inside Router and fix the search bugs */}
            <NavigationHandler setAppNavigate={setAppNavigate} />
            {/* Pass the search setter AND query to the clearer */}
            <SearchClearer onSearch={setProductSearchQuery} productSearchQuery={productSearchQuery} />

            <Routes>
                {/* --- THIS IS THE FIX FOR HOMEPAGE --- */}
                {/* HomePage no longer receives 'products' or 'loading'. */}
                {/* It will manage its own data and be immune to search. */}
                <Route path="/" element={<HomePage {...commonProps} />} />
                {/* --- END OF FIX --- */}

                <Route path="/login" element={<LoginPage {...commonProps} onLogin={handleLogin} />} />
                <Route path="/register" element={<RegisterPage {...commonProps} />} />
                <Route path="/aboutus" element={<AboutUsPage {...commonProps} />} />
                <Route path="/contact" element={<ContactPage {...commonProps} />} />
                <Route path="/todaysdeal" element={<TodaysDeal {...commonProps} />} />
                <Route path="/forgotpassword" element={<ForgotPasswordPage {...commonProps} />} /> 
                <Route path="/reset-password" element={<ResetPasswordPage {...commonProps} />} />
                <Route path="/wishlist" element={<WishlistPage {...commonProps} />} />
                
                {/* All other pages RECEIVE the global products prop */}
                <Route path="/electronics" element={<ElectronicsPage {...commonProps} products={products} loading={loadingProducts} />} />
                <Route path="/stationary" element={<StationeryPage {...commonProps} products={products} loading={loadingProducts} />} />
                <Route path="/toys" element={<ToysPage {...commonProps} products={products} loading={loadingProducts} />} />
                
                {/* --- DELETE OLD/BROKEN ROUTES --- */}
                {/* <Route path="/samsung" ... /> */}
                {/* <Route path="/doms" ... /> */}

                {/* --- ADD NEW DYNAMIC BRAND ROUTE --- */}
                <Route 
                    path="/brand/:brandName" 
                    element={<BrandPage {...commonProps} products={products} loading={loadingProducts} />} 
                />

                <Route 
                    path="/product/:productId" 
                    element={<ProductDetailPage {...commonProps} />} // productData prop removed, it fetches its own
                />
                <Route path="/cart" element={<CartPage {...commonProps} />} />
                <Route path="/checkout" element={<CheckoutPage {...commonProps} />} /> 
                <Route path="/your-account" element={<YourAccountPage {...commonProps} />} />
                <Route path="/your-orders" element={<YourOrdersPage {...commonProps} />} />
                <Route path="/admin-dashboard" element={<AdminDashboard {...commonProps} onAddProduct={onAddProduct} />} />
                
                <Route path="/logout" element={<LogoutHandler onLogout={handleLogout} />} />
            </Routes>
        </Router>
    );
}
export default App;

