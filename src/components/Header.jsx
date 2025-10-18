import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faSearch, faUserCircle, faUser, faSignOutAlt, faClipboardList, faTachometerAlt } from '@fortawesome/free-solid-svg-icons';

const Header = ({ user, onLogout, onSearch }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    // State for the search input value
    const [searchQuery, setSearchQuery] = useState(''); 
    const isAdmin = user?.username === 'admin';

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const toggleProfileDropdown = () => {
        setIsProfileDropdownOpen(!isProfileDropdownOpen);
    };

    const handleLogoutClick = () => {
        onLogout();
        setIsProfileDropdownOpen(false);
    };
    
    // --- NEW: Search Handler connected to React State and onSearch Prop ---
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        // 1. Call the function passed from HomePage (which handles navigation)
        if (onSearch && searchQuery.trim() !== '') {
            onSearch(searchQuery);
        }
        // 2. Clear the local input state
        setSearchQuery(''); 
    };
    // --- END NEW ---

    const filterFunction = (event) => {
        // Keeping this local filter function for the 'All' dropdown, 
        // but the main search uses handleSearchSubmit.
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
        <>
            <section id="header">
                <Link to="/"><img src="/images/Extras/LOGO FINAL.png" className="logo" alt="E-Commerce Store Logo" /></Link>
                <div className="dropdown">
                    <button onClick={toggleDropdown} className="dropbtn">All</button>
                    <div id="myDropdown" className={`dropdown-content ${isDropdownOpen ? 'show' : ''}`}>
                        <input type="text" placeholder="Search.." id="myInput" onKeyUp={filterFunction} />
                        <Link to="/stationary" onClick={() => setIsDropdownOpen(false)}>Stationery</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Toys</Link>
                        <Link to="/electronics" onClick={() => setIsDropdownOpen(false)}>Electronics</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Clothing</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Home Appliances</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>C&B Products</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Home Decore</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Tools And Accesories</Link>
                        <Link to="/aboutus" onClick={() => setIsDropdownOpen(false)}>About Us</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Blog</Link>
                        <Link to="/contact" onClick={() => setIsDropdownOpen(false)}>Contact</Link>
                        <Link to="#" onClick={() => setIsDropdownOpen(false)}>Support</Link>
                    </div>
                </div>
                <div className="topnav">
                    {/* --- MAIN SEARCH BAR - CONNECTED TO HOMEPAGE LOGIC --- */}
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
                    {/* --- END MAIN SEARCH BAR --- */}
                </div>
                <div>
                    <ul id="navbar">
                        <li><Link className="active" to="/">HOME</Link></li>
                        {!user && <li><Link to="/login">LOGIN</Link></li>}
                        {!user && <li><Link to="/register">REGISTER</Link></li>}
                        <li><Link to="/contact">CONTACT</Link></li>
                        <li><Link to="/cart"><FontAwesomeIcon icon={faShoppingCart} /></Link></li>
                        {user && (
                            <li className="profile-dropdown-container">
                                <span className="profile-icon" onClick={toggleProfileDropdown}>
                                    <FontAwesomeIcon icon={faUserCircle} size="2x" />
                                </span>
                                {isProfileDropdownOpen && (
                                    <div className="profile-dropdown-menu">
                                        <div className="profile-header">
                                            <span>Hello, {user.username}</span>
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
                                        <Link to="/customer-service" onClick={() => setIsProfileDropdownOpen(false)}>
                                            <FontAwesomeIcon icon={faUser} className="mr-2" /> Customer Service
                                        </Link>
                                        <div className="dropdown-divider"></div>
                                        <Link to="#" onClick={handleLogoutClick}>
                                            <FontAwesomeIcon icon={faSignOutAlt} className="mr-2" /> Sign Out
                                        </Link>
                                    </div>
                                )}
                            </li>
                        )}
                    </ul>
                </div>
            </section>
            <section id="exheader">
                <div className="w3-container"></div>
                <div>
                    <ul id="menu">
                        <li><Link to="#">TODAY'S DEAL</Link></li>
                        <li><Link to="#">SEASON SPECIAL</Link></li>
                        <li><Link to="#">GIFTS</Link></li>
                        <li><Link to="#">BLOG</Link></li>
                        <li><Link to="/aboutus">ABOUT</Link></li>
                    </ul>
                </div>
            </section>
        </>
    );
};

export default Header;
