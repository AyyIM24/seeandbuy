import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const LoginPage = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const registeredUserString = localStorage.getItem('registeredUser');
        const registeredUser = registeredUserString ? JSON.parse(registeredUserString) : null;

        const validUsers = [
            { username: 'admin', password: 'password123' },
        ];
        
        // Add the user from localStorage to the list of valid users
        if (registeredUser) {
            validUsers.push(registeredUser);
        }

        const userFound = validUsers.find(
            (user) => user.username === username && user.password === password
        );

        if (userFound) {
            alert('Login successful!');
            onLogin(userFound.username); // Call the onLogin prop with the username
            navigate('/');
        } else {
            setError('Invalid username or password.');
        }
    };

    return (
        <div>
            <Header />
            <section id="login">
                <div className="login">
                    <form onSubmit={handleSubmit} method="post">
                        <h1><u>LOGIN</u></h1>
                        <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>
                        <u><b><label htmlFor="username">USERNAME</label></b></u>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <br /><br /><br />
                        <b><u><label htmlFor="password">PASSWORD</label></u></b>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <br />
                        <button type="submit">Login</button><br /><br />
                        <br />New User?<br /><Link to="/register"> Register Here</Link><br />
                        <br /> <Link to="#">Forgot Password?</Link>
                        <br /><br /><br /><p>© 2025,C&B.com,Inc. or its affiliates</p>
                    </form>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default LoginPage;