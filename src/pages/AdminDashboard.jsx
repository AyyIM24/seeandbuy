import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AddProductForm from '../components/AddProductForm';

const AdminDashboard = ({ user, onAddProduct, onLogout }) => {
    const navigate = useNavigate();

    // Check if the logged-in user is an admin
    const isAdmin = user?.username === 'admin';

    // If not an admin, redirect them to the home page or login
    if (!isAdmin) {
        navigate('/login');
        return null;
    }

    return (
        <div>
            <Header user={user} onLogout={onLogout} />
            <div className="section-p1" id="admin-dashboard">
                <div className="admin-container">
                    <h1 style={{fontSize: '30px', marginBottom: '20px'}}>Admin Dashboard</h1>
                    <p style={{fontSize: '18px', color: '#555'}}>Welcome, {user.username}! Use the form below to add new products to the store.</p>
                    <div className="add-product-section">
                        <AddProductForm onAddProduct={onAddProduct} />
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AdminDashboard;