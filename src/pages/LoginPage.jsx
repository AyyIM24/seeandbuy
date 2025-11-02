import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
// We don't import authservice, App.js passes the function
// import { loginUser } from '../services/authservice'; 

// Receive props from App.js (user, onLogout, onSearch, onLogin)
const LoginPage = ({ onLogin, user, onLogout, onSearch }) => { 
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const credentials = {
            email: email,
            password: password
        };

        try {
            // Call the onLogin prop from App.js
            await onLogin(credentials);
            
            setLoading(false);
            console.log('Login successful!');
            navigate('/'); // Redirect to homepage

        } catch (err) {
            setLoading(false);
            if (err.response && (err.response.status === 401 || err.response.status === 403)) {
                setError('Invalid email or password. Please try again.');
            } else if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError('Login failed. Please check your connection and try again.');
            }
            console.error(err);
        }
    };

    return (
        <div>
            {/* Pass props down to Header */}
            <Header user={user} onLogout={onLogout} onSearch={onSearch} />
            <section id="login">
                <form onSubmit={handleSubmit}>
                    <h1> <u>LOGIN</u></h1>
                    {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                    
                    <u><b><label htmlFor="email">EMAIL</label></b></u>
                    <input type="email" id="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
                    
                    <u><b><label htmlFor="password">PASSWORD</label></b></u>
                    <input type="password" id="password" name="password" required value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} />
                    
                    <button type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                    <br /><br />
                    <br />Don't Have An Account?<br /><Link to="/register"> Register Here</Link>
                    <br />
                    <br /><Link to="/forgotpassword">Forgot Password?</Link>
                    <br /><br />
                    <br /><p>© 2025,C&B.com,Inc. or its affiliates</p>
                </form>
            </section>
            <Footer />
        </div>
    );
};

export default LoginPage;