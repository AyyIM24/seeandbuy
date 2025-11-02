import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faSearch, faUserCircle, faUser, faSignOutAlt, faClipboardList, faTachometerAlt,faHeart } from '@fortawesome/free-solid-svg-icons';

// Header receives user, onLogout, onSearch from App.js
const Header = ({ user, onLogout, onSearch }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState(''); 
    const navigate = useNavigate(); // Get navigate hook
    
    // --- FIX 1: Check user.role for admin ---
    // The user object from login is { id, name, email, token, role }
    const isAdmin = user?.role === 'ADMIN';

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const toggleProfileDropdown = () => {
        setIsProfileDropdownOpen(!isProfileDropdownOpen);
    };

    const handleLogoutClick = () => {
        if (onLogout) {
            onLogout(); // Call the logout function from App.js
        }
        setIsProfileDropdownOpen(false); // Close dropdown
        navigate('/login'); // Navigate to login page
    };
    
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (onSearch && searchQuery.trim() !== '') {
            onSearch(searchQuery); // Pass query up to App.js
        }
        setSearchQuery(''); 
    };

    const filterFunction = (event) => {
        // This function filters the dropdown links, it's fine as is
        var input, filter, div, a, i, txtValue;
        input = event.target;
        filter = input.value.toUpperCase();
        div = document.getElementById("myDropdown");
        a = div.getElementsByTagName("a");
        for (i = 0; i < a.length; i++) {
            txtValue = a[i].textContent || a[i].innerText;
            if (txtValue.toUpperCase().indexOf(filter) > -1) {
                a[i].style.display = "";
            } else {
                a[i].style.display = "none";
            }
        }
    };

    return (
        <div style={{ position: 'sticky', top: 0, zIndex: 1001, backgroundColor: 'white' }}>
            <section id="header">
                <Link to="/"><img src="/images/Extras/LOGO FINAL.png" className="logo" alt="E-Commerce Store Logo" /></Link>
                <div className="dropdown">
                    <button onClick={toggleDropdown} className="dropbtn">All</button>
                    <div id="myDropdown" className={`dropdown-content ${isDropdownOpen ? 'show' : ''}`}>
                        <input type="text" placeholder="Search.." id="myInput" onKeyUp={filterFunction} />
                        <Link to="/stationary" onClick={() => setIsDropdownOpen(false)}>Stationery</Link>
                        <Link to="/toys" onClick={() => setIsDropdownOpen(false)}>Toys</Link>
                        <Link to="/electronics" onClick={() => setIsDropdownOpen(false)}>Electronics</Link>
                        {/* ... other links ... */}
                    </div>
                </div>
                <div className="topnav">
                    <div className="search-container">
                        <form onSubmit={handleSearchSubmit}>
                            <input 
                                type="text" 
                                placeholder="Search.." 
                                name="search" 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button type="submit">
                                <FontAwesomeIcon icon={faSearch} />
                            </button>
                        </form>
                    </div>
                </div>
                <div>
                    <ul id="navbar">
                        <li><Link className="active" to="/">HOME</Link></li>
                        
                        {/* --- DYNAMIC LINKS START --- */}
                        {/* Show Login/Register only if 'user' is null */}
                        {!user && <li><Link to="/login">LOGIN</Link></li>}
                        {!user && <li><Link to="/register">REGISTER</Link></li>}
                        {/* --- END LINKS --- */}

                        <li><Link to="/contact">CONTACT</Link></li>
                        <li><Link to="/cart"><FontAwesomeIcon icon={faShoppingCart} /></Link></li>

                        {/* --- DYNAMIC PROFILE DROPDOWN --- */}
                        {/* Show profile icon only if 'user' is not null */}
                        {user && (
                            <li className="profile-dropdown-container">
                                <span className="profile-icon" onClick={toggleProfileDropdown}>
                                    <FontAwesomeIcon icon={faUserCircle} size="2x" />
                                </span>
                                {isProfileDropdownOpen && (
                                    <div className="profile-dropdown-menu">
                                        <div className="profile-header">
                                            {/* --- FIX 2: Use user.name (from backend) not user.username --- */}
                                            <span>Hello, {user.name}</span> 
                                        </div>
                                        {isAdmin && (
                                            <Link to="/admin-dashboard" onClick={() => setIsProfileDropdownOpen(false)}>
                                                <FontAwesomeIcon icon={faTachometerAlt} className="mr-2" /> Admin Dashboard
                                            </Link>
                                        )}
                                        <Link to="/your-account" onClick={() => setIsProfileDropdownOpen(false)}>
                                            <FontAwesomeIcon icon={faUser} className="mr-2" /> Your Account
                                        </Link>
                                        <Link to="/your-orders" onClick={() => setIsProfileDropdownOpen(false)}>
                                            <FontAwesomeIcon icon={faClipboardList} className="mr-2" /> Your Orders
                                        </Link>
                                        <Link to="/cart" onClick={() => setIsProfileDropdownOpen(false)}>
                                            <FontAwesomeIcon icon={faShoppingCart} className="mr-2" /> Your Cart
                                        </Link>
                                        <Link to="/wishlist" onClick={() => setIsProfileDropdownOpen(false)}>
                                            <FontAwesomeIcon icon={faHeart} className="mr-2" /> My Wishlist
                                        </Link>
                                        <Link to="/customer-service" onClick={() => setIsProfileDropdownOpen(false)}>
                                            <FontAwesomeIcon icon={faUser} className="mr-2" /> Customer Service
                                        </Link>
                                        <div className="dropdown-divider"></div>
                                        <Link to="#" onClick={handleLogoutClick}> {/* This now calls onLogout from App.js */}
                                            <FontAwesomeIcon icon={faSignOutAlt} className="mr-2" /> Sign Out
                                        </Link>
                                    </div>
                                )}
                            </li>
                        )}
                        {/* --- END PROFILE DROPDOWN --- */}

                    </ul>
                </div>
            </section>
            <section id="exheader">
                <div className="w3-container"></div>
                <div>
                    <ul id="menu">
                        <li><Link to="/todaysdeal">TODAY'S DEAL</Link></li>
                        <li><Link to="#">SEASON SPECIAL</Link></li>
                        <li><Link to="#">GIFTS</Link></li>
                        <li><Link to="#">BLOG</Link></li>
                        <li><Link to="/aboutus">ABOUT</Link></li>
                    </ul>
                </div>
            </section>
        </div>
    );
};

export default Header;