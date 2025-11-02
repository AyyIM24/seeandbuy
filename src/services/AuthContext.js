import React, { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, logoutUser, getCurrentUser } from './authservice'; // Import your auth functions

// 1. Create the Context
const AuthContext = createContext(null);

// 2. Create the Provider Component
// This component will wrap your entire app
export const AuthProvider = ({ children }) => {
    // Initialize state by checking localStorage for an existing user
    const [currentUser, setCurrentUser] = useState(getCurrentUser());
    const navigate = useNavigate();

    // Function to log in
    // We'll call this from the LoginPage
    const login = async (credentials) => {
        try {
            const userData = await loginUser(credentials); // Calls your service
            setCurrentUser(userData); // Set the user in our global state
            return userData; // Return user data to the component
        } catch (error) {
            throw error; // Let the component handle the error
        }
    };

    // Function to log out
    // We'll call this from the Header
    const logout = () => {
        logoutUser(); // Clears localStorage
        setCurrentUser(null); // Clear the user from our global state
        navigate('/login'); // Send user to login page
    };

    // The values to be shared with all child components
    const value = {
        currentUser,
        login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// 3. Create a custom hook to easily use the context
export const useAuth = () => {
    return useContext(AuthContext);
};