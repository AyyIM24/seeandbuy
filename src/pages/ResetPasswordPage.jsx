import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import apiService from '../services/apiService'; // Import apiService

const ResetPasswordPage = ({ user, onLogout, onSearch }) => { 
    const [token, setToken] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    
    // This hook reads the URL query parameters
    const [searchParams] = useSearchParams();

    // On page load, get the "token" from the URL and set it in our state
    useEffect(() => {
        const urlToken = searchParams.get('token');
        if (urlToken) {
            setToken(urlToken);
        } else {
            setError("No reset token found. Please request a new link.");
        }
    }, [searchParams]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        if (!token) {
            setError("No reset token found. Please request a new link.");
            return;
        }

        setLoading(true);

        try {
            // Call the new backend endpoint
            const response = await apiService.post('/auth/reset-password', { 
                token: token,
                password: password 
            });
            
            setLoading(false);
            setMessage(response.data.message + " You will be redirected to login.");
            
            // Redirect to login after a few seconds
            setTimeout(() => {
                navigate('/login');
            }, 3000);

        } catch (err) {
            setLoading(false);
            setError(err.response?.data?.message || "An error occurred. Please try again.");
            console.error(err);
        }
    };

    return (
        <div>
            <Header user={user} onLogout={onLogout} onSearch={onSearch} />
            <section id="login"> {/* Re-using login page CSS */}
                <form onSubmit={handleSubmit}>
                    <h1> <u>SET NEW PASSWORD</u></h1>
                    
                    {error && <p style={{ color: 'red', textAlign: 'center', fontWeight: 'bold' }}>{error}</p>}
                    {message && <p style={{ color: 'green', textAlign: 'center', fontWeight: 'bold' }}>{message}</p>}

                    {!message && ( // Hide form on success
                        <>
                            {/* The token is now read-only, as it comes from the URL */}
                            <u><b><label htmlFor="token">RESET TOKEN</label></b></u>
                            <input 
                                type="text" 
                                id="token" 
                                name="token" 
                                placeholder="Token from your email..." 
                                required 
                                value={token} 
                                onChange={(e) => setToken(e.target.value)} 
                                disabled={loading} 
                                readOnly // Make it read-only
                            />
                            
                            <u><b><label htmlFor="password">NEW PASSWORD</label></b></u>
                            <input type="password" id="password" name="password" required value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} />
                            
                            <u><b><label htmlFor="confirm_password">CONFIRM NEW PASSWORD</label></b></u>
                            <input type="password" id="confirm_password" name="confirm_password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={loading} />
                            
                            <button type="submit" disabled={loading || !token}>
                                {loading ? 'Resetting...' : 'Reset Password'}
                            </button>
                        </>
                    )}
                    
                    <br /><br />
                    <Link to="/login">Back to Login</Link>
                </form>
            </section>
            <Footer />
        </div>
    );
};

export default ResetPasswordPage;

