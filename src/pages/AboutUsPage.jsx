import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AboutUsPage = ({user, onLogout, onSearch}) => {
    return (
        <div className="about-us-container">
             <Header user={user} onLogout={onLogout} onSearch={onSearch} />
            <section id="card">
                <div className="aboutus">
                    <h1>#Know_Us</h1>
                    <h3>Who We Are?</h3>
                </div>
            </section>
            <section id="about-us" className="section-p1">
                <img src="images/Extras/C&BWorkspace.jpeg" alt="C&B work space" />
                <div>
                    <h3>About Us</h3>
                    <h5>
                        <p>We are a team of dedicated professionals committed to providing top-notch services and solutions to our clients. Our mission is to deliver exceptional value through innovative approaches and a customer-centric mindset.</p>
                        <br />
                        <p>With years of experience in the industry, we have built a reputation for excellence and reliability. Our team is passionate about what we do, and we strive to exceed expectations in every project we undertake.</p>
                        <br />
                        <p>At our core, we believe in integrity, collaboration, and continuous improvement. We work closely with our clients to understand their unique needs and tailor our services to meet those requirements effectively.</p>
                        <br />
                        <p>Whether you're looking for expert advice, strategic planning, or hands-on support, we are here to help you achieve your goals. Join us on this journey, and let's create something amazing together!</p>
                    </h5>
                </div>
            </section>
            <section id="ban_down">
                <div className="aboutus">
                    <h1>Sign-Up for NewsLetters</h1>
                    <h3>Get E-mail Updates about our latest shop and <i>speacial offers.</i></h3>
                    <input type="text" placeholder="Your E-mail Address" />
                    <button className="normal">Sign-Up</button>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default AboutUsPage;