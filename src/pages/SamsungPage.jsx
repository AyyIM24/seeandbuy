import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const SamsungPage = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 12;

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };

    const samsungProducts = [
        { id: 1, image: "/Products/Electronics/Samsung/s29.avif", brand: "Samsung", name: "Samsung Flipsuit Case (or Flipsuit Card Case)", stars: 5, price: "₹5000" },
        { id: 2, image: "/products/Electronics/Samsung/s2.webp", brand: "Samsung", name: "Samsung 25W Fast Charger | Compact & Efficient", stars: 5, price: "₹1,299" },
        { id: 3, image: "/products/Electronics/Samsung/s3.avif", brand: "Samsung", name: "Samsung Galaxy Watch | Sleek Design | White Edition", stars: 5, price: "₹15,999" },
        { id: 4, image: "/products/Electronics/Samsung/s4.webp", brand: "Samsung", name: "Samsung Galaxy Tab A9 | 10.9-inch Display | Wi-Fi", stars: 4, price: "₹17,999" },
        { id: 5, image: "/products/Electronics/Samsung/s5.webp", brand: "Samsung", name: "Samsung Galaxy Watch 6 Classic | Premium Smartwatch", stars: 5, price: "₹28,999" },
        { id: 6, image: "/products/Electronics/Samsung/s6.webp", brand: "Samsung", name: "Samsung QLED 4K Smart TV | 55 inch | Quantum HDR", stars: 5, price: "₹74,999" },
        { id: 7, image: "/products/Electronics/Samsung/s7.avif", brand: "Samsung", name: "Samsung Galaxy S24 Ultra 5G | 200MP Camera | AI Power", stars: 5, price: "₹1,29,999" },
        { id: 8, image: "/products/Electronics/Samsung/s8.avif", brand: "Samsung", name: "Samsung Galaxy Buds3 Pro | Hi-Fi Sound | ANC", stars: 4, price: "₹18,999" },
        { id: 9, image: "/products/Electronics/Samsung/s9.avif", brand: "Samsung", name: "Samsung Galaxy M15 5G | 6000mAh Battery", stars: 4, price: "₹13,499" },
        { id: 10, image: "/products/Electronics/Samsung/s10.webp", brand: "Samsung", name: "Samsung Neo QLED 8K TV | 85 inch | Ultimate Display", stars: 5, price: "₹5,49,999" },
        { id: 11, image: "/products/Electronics/Samsung/s11.webp", brand: "Samsung", name: "Samsung OLED 4K Smart TV | Stunning Visuals", stars: 5, price: "₹1,19,999" },
        { id: 12, image: "/products/Electronics/Samsung/s12.webp", brand: "Samsung", name: "Samsung Neo QLED 8K Smart TV | Ultimate Clarity", stars: 5, price: "₹2,99,999" },
        { id: 13, image: "/products/Electronics/Samsung/s13.webp", brand: "Samsung", name: "Samsung OLED 4K Smart TV | Immersive Viewing", stars: 5, price: "₹1,39,999" },
        { id: 14, image: "/products/Electronics/Samsung/s14.webp", brand: "Samsung", name: "Samsung Crystal UHD Smart TV | Vibrant Colors", stars: 4, price: "₹49,999" },
        { id: 15, image: "/products/Electronics/Samsung/s15.webp", brand: "Samsung", name: "Samsung Single Door Refrigerator | Floral Design | 5 Star", stars: 4, price: "₹19,999" },
        { id: 16, image: "/products/Electronics/Samsung/s16.avif", brand: "Samsung", name: "Samsung Double Door Refrigerator | Elegant Silver | Digital Inverter", stars: 4, price: "₹34,999" },
        { id: 17, image: "/products/Electronics/Samsung/s17.avif", brand: "Samsung", name: "Samsung Front Load Washing Machine | 5 Star Rated | Hygiene Steam", stars: 5, price: "₹39,999" },
        { id: 18, image: "/products/Electronics/Samsung/s18.webp", brand: "Samsung", name: "Samsung Galaxy Book 4 Pro | Slim & Powerful Laptop | Intel Core Ultra", stars: 5, price: "₹1,09,999" },
        { id: 19, image: "/products/Electronics/Samsung/s19.webp", brand: "Samsung", name: "Samsung Galaxy Book 3 Pro | Convertible Touchscreen | Lightweight Design", stars: 5, price: "₹99,999" },
        { id: 20, image: "/products/Electronics/Samsung/s20.webp", brand: "Samsung", name: "Samsung Galaxy Book 4 | Vivid Display | High Performance", stars: 5, price: "₹84,999" },
        { id: 21, image: "/products/Electronics/Samsung/s21.webp", brand: "Samsung", name: "Samsung Galaxy Book 360 | Convertible 2-in-1 Laptop", stars: 5, price: "₹1,34,999" },
        { id: 22, image: "/products/Electronics/Samsung/s22.webp", brand: "Samsung", name: "Samsung Galaxy Buds Pro 2 | Metallic Silver | Active Noise Cancellation", stars: 5, price: "₹21,999" },
        { id: 23, image: "/products/Electronics/Samsung/s23.webp", brand: "Samsung", name: "Samsung Galaxy Buds Live | White Edition | High Fidelity Sound", stars: 4, price: "₹15,999" },
        { id: 24, image: "/products/Electronics/Samsung/s24.webp", brand: "Samsung", name: "Samsung Galaxy Book Ultra | Performance Laptop | Dedicated GPU", stars: 5, price: "₹1,59,999" },
        { id: 25, image: "/products/Electronics/Samsung/s25.avif", brand: "Samsung", name: "Samsung Galaxy S24 FE | Fan Edition Smartphone | Crystal Pink Finish", stars: 5, price: "₹64,999" },
        { id: 26, image: "/products/Electronics/Samsung/s26.avif", brand: "Samsung", name: "Samsung Galaxy Ring | Gold Edition | Advanced Health Tracker", stars: 5, price: "₹34,999" },
        { id: 27, image: "/products/Electronics/Samsung/s27.webp", brand: "Samsung", name: "Samsung Galaxy Buds 2 | Onyx Black | Ergonomic Design", stars: 4, price: "₹12,999" },
        { id: 28, image: "/products/Electronics/Samsung/s28.avif", brand: "Samsung", name: "Samsung USB-C Multiport Adapter | 5-in-1 Hub | HDMI & Ethernet", stars: 4, price: "₹4,999" }
      
      ];

    const totalPages = Math.ceil(samsungProducts.length / productsPerPage);
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = samsungProducts.slice(indexOfFirstProduct, indexOfLastProduct);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const renderStars = (numStars) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(<FontAwesomeIcon key={i} icon={faStar} color={i < numStars ? "gold" : "lightgray"} />);
        }
        return stars;
    };
    
    return (
        <div>
            <Header />
            <div className="header-img">
                <img src="/images/Extras/Your paragraph text.png" alt="" />
            </div>
            <section id="products" className="section-p1">
                <h3 style={{fontSize: '40px'}}>Featured Products</h3>
                <div className="pro-container">
                    {currentProducts.map(product => (
                        <div className="pro" key={product.id}>
                            <Link to="/product"><img src={product.image} alt={product.name} /></Link>
                            <div className="decs">
                                <span>{product.brand}</span>
                                <h5>{product.name}</h5>
                                <div className="star">
                                    {renderStars(product.stars)}
                                </div>
                                <h4>{product.price}</h4>
                            </div>
                            <Link to="#"><FontAwesomeIcon icon={faShoppingCart} className='cart' /></Link>
                        </div>
                    ))}
                </div>
            </section>
            <section id="pagination" className="section-p1">
                {[...Array(totalPages)].map((_, i) => (
                    <Link 
                        key={i + 1} 
                        to="#" 
                        onClick={() => paginate(i + 1)}
                        className={currentPage === i + 1 ? 'active' : ''}
                    >
                        {i + 1}
                    </Link>
                ))}
                <Link to="#" onClick={() => paginate(currentPage < totalPages ? currentPage + 1 : currentPage)}><FontAwesomeIcon icon={faArrowRight} /></Link>
            </section>
            <Footer />
        </div>
    );
};

export default SamsungPage;