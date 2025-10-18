import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import Header from '../components/Header';
import Footer from '../components/Footer';

const DomsPage = () => {
    // This is a direct translation of the products from your Doms HTML
    const domsProducts = [
        { image: "products/Stationery/Doms/1.png", brand: "Doms", name: "Doms Smart Kit|Combination of 12 Stationery Items", stars: 5, price: "₹400" },
        { image: "products/Stationery/Doms/p6.webp", brand: "Doms", name: "Doms Colour Pencils (10 pencils)", stars: 5, price: "₹150" },
        { image: "products/Stationery/Doms/p7.webp", brand: "Doms", name: "Doms Magic Pens", stars: 5, price: "₹400" },
        { image: "products/Stationery/Doms/2.webp", brand: "Doms", name: "Doms Pencil Box Set | Scale | Fancy Eraser", stars: 4, price: "₹80" },
        { image: "products/Stationery/Doms/p9.webp", brand: "Doms", name: "Doms Moellding Dough", stars: 5, price: "₹400" },
        { image: "products/Stationery/Doms/p10.webp", brand: "Doms", name: "Doms Smart Modelling Dough|Combination of 11 Dough", stars: 5, price: "₹600" },
        { image: "products/Stationery/Doms/p11.webp", brand: "Doms", name: "Doms Smart Bag", stars: 5, price: "₹800" },
        { image: "products/Stationery/Doms/p13.webp", brand: "Doms", name: "Doms Unicorn Kids Set", stars: 5, price: "₹300" },
        { image: "products/Stationery/Doms/p14.webp", brand: "Doms", name: "Doms Kids Colour Pencils", stars: 5, price: "₹200" },
        { image: "products/Stationery/Doms/p15.webp", brand: "Doms", name: "Doms Pencils+Colours", stars: 5, price: "₹200" },
        { image: "products/Stationery/Doms/p16.webp", brand: "Doms", name: "Doms Smart Pencis", stars: 5, price: "₹100" },
        { image: "products/Stationery/Doms/p17.webp", brand: "Doms", name: "Doms Art Apps Nxt", stars: 5, price: "₹500" },
        { image: "products/Stationery/Doms/p18.webp", brand: "Doms", name: "Doms Smart Painting Kit", stars: 5, price: "₹220" },
        { image: "products/Stationery/Doms/p19.webp", brand: "Doms", name: "Doms Accumate Geometry Box", stars: 5, price: "₹250" },
        { image: "products/Stationery/Doms/p20.webp", brand: "Doms", name: "Doms Geometry Box |Kids", stars: 5, price: "₹150" },
        { image: "products/Stationery/Doms/p30.webp", brand: "Doms", name: "Doms A4 Size Notebooks", stars: 5, price: "₹300" },
        { image: "products/Stationery/Doms/p32.webp", brand: "Doms", name: "Doms One Sided Drawing Book", stars: 5, price: "₹110" },
        { image: "products/Stationery/Doms/p21.webp", brand: "Doms", name: "Doms Scool Geometry Box", stars: 5, price: "₹150" },
        { image: "products/Stationery/Doms/p31.webp", brand: "Doms", name: "Doms A5 Size Notebook |School", stars: 5, price: "₹80" },
        { image: "products/Stationery/Doms/p36.jpg", brand: "Doms", name: "Doms iNOX Gel Pen | Pack Of 10", stars: 5, price: "₹120" },
        { image: "products/Stationery/Doms/p38.webp", brand: "Doms", name: "Doms ProXima Ball Pens", stars: 5, price: "₹300" },
        { image: "products/Stationery/Doms/p25.webp", brand: "Doms", name: "Doms Sketch Pens", stars: 5, price: "₹200" },
        { image: "products/Stationery/Doms/p26.webp", brand: "Doms", name: "Doms Fixy Fix Glue Stick", stars: 5, price: "₹20" },
        { image: "products/Stationery/Doms/p27.webp", brand: "Doms", name: "Doms Oil Pastels", stars: 5, price: "₹300" },
        { image: "products/Stationery/Doms/p28.png", brand: "Doms", name: "Doms Extra White Glue |Pack of 10", stars: 5, price: "₹200" },
        { image: "products/Stationery/Doms/p29.webp", brand: "Doms", name: "Doms Office Diary|Register", stars: 5, price: "₹220" },
        { image: "products/Stationery/Doms/p34.webp", brand: "Boat", name: "Doms A4 Notebooks", stars: 4, price: "₹370" },
        { image: "products/Stationery/Doms/p35.webp", brand: "C&B", name: "Doms Infinixy Black Ball Pens|Set Of 50", stars: 3, price: "₹450" },
    ];

    const renderStars = (numStars) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(<FontAwesomeIcon key={i} icon={faStar} color={i < numStars ? "gold" : "lightgray"} />);
        }
        return stars;
    };

    const handleAddToCart = (product) => {
        // You would need to pass this function down from App.js
        console.log(`Added ${product.name} to cart!`);
    };

    return (
        <div>
            <Header />
            <div className="doms-page-container">
                <div className="header-img">
                    <img src="images/Hero/dom_ban.png" alt="" />
                </div>
                <section id="products" className="section-p1">
                    <h3 style={{ fontSize: '40px' }}>Featured Products</h3>
                    <div className="pro-container">
                        {domsProducts.map((product, index) => (
                            <div className="pro" key={index}>
                                <img src={product.image} alt={product.name} />
                                <div className="decs">
                                    <span>{product.brand}</span>
                                    <h5>{product.name}</h5>
                                    <div className="star">
                                        {renderStars(product.stars)}
                                    </div>
                                    <h4>{product.price}</h4>
                                </div>
                                <a href="#"><i className="fas fa-shopping-cart cart" onClick={() => handleAddToCart(product)}></i></a>
                            </div>
                        ))}
                    </div>
                </section>
                <section id="pagination" className="section-p1">
                    <Link to="#">1</Link>
                    <Link to="#">2</Link>
                    <Link to="#">3</Link>
                    <Link to="#"><i className="fas fa-arrow-right"></i></Link>
                </section>
            </div>
            <Footer />
        </div>
    );
};

export default DomsPage;