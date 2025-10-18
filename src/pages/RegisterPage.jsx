import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const isStrongPassword = (pwd) => {
        const strongRegex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\\$%\\^&\\*])(?=.{8,})");
        return strongRegex.test(pwd);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        if (!isStrongPassword(password)) {
            setError('Password is not strong enough. It must be at least 8 characters long and contain uppercase, lowercase, a number, and a special character.');
            return;
        }

        const newUser = {
            username: name,
            password: password,
        };
        
        // Save the new user's credentials to localStorage
        localStorage.setItem('registeredUser', JSON.stringify(newUser));

        alert(`Registration successful! You can now log in with your new account.`);
        navigate('/login');
    };

    return (
        <div>
            <Header />
            <section id="register">
                <form onSubmit={handleSubmit}>
                    <h1> <u><b>CREATE AN ACCOUNT</b></u></h1>
                    {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                    
                    <u><b><label htmlFor="name">YOUR NAME</label></b></u>
                    <input type="text" id="name" name="name" required value={name} onChange={(e) => setName(e.target.value)} />
                    
                    <u><b><label htmlFor="email">EMAIL</label></b></u>
                    <input type="email" id="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                    
                    <u><b><label htmlFor="password">PASSWORD</label></b></u>
                    <input type="password" id="password" name="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                    
                    <u><b><label htmlFor="confirm_password">CONFIRM PASSWORD</label></b></u>
                    <input type="password" id="confirm_password" name="confirm_password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                    
                    <button type="submit">Register</button>
                    
                    <br />Already Have An Account?<br /><Link to="/login"> Login Here</Link>
                    <br /><Link to="#">Forgot Password?</Link>
                    <br /><p>© 2025,C&B.com,Inc. or its affiliates</p>
                </form>
            </section>
            <Footer />
        </div>
    );
};

export default RegisterPage;