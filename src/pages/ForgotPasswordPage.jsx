import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import apiService from '../services/apiService'; // Import apiService

const ForgotPasswordPage = ({ user, onLogout, onSearch }) => { 
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(''); // To show success

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);

        try {
            // Call the new backend endpoint
            const response = await apiService.post('/auth/forgot-password', { email });
            
            setLoading(false);
            // This message matches the secure response from your backend
            setMessage(response.data.message);

        } catch (err) {
            setLoading(false);
            // Show the generic message even on error for security
            // (prevents "user not found" errors)
            setMessage("If an account with this email exists, a password reset link has been sent.");
            console.error(err);
        }
    };

    return (
        <div>
            <Header user={user} onLogout={onLogout} onSearch={onSearch} />
            <section id="login"> {/* Re-using login page CSS */}
                <form onSubmit={handleSubmit}>
                    <h1> <u>RESET PASSWORD</u></h1>
                    <p style={{textAlign: 'center', lineHeight: 1.5, marginBottom: '15px'}}>
                        Enter your account's email address and we will send you a link to reset your password.
                    </p>
                    
                    {error && <p style={{ color: 'red', textAlign: 'center', fontWeight: 'bold' }}>{error}</p>}
                    {message && <p style={{ color: 'green', textAlign: 'center', fontWeight: 'bold' }}>{message}</p>}
                    
                    {!message && ( // Only show the form if we haven't sent the email
                        <>
                            <u><b><label htmlFor="email">EMAIL</label></b></u>
                            <input type="email" id="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
                            
                            <button type="submit" disabled={loading}>
                                {loading ? 'Sending...' : 'Send Reset Link'}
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

export default ForgotPasswordPage;

