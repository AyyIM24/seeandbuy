import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ContactPage = () => {
    return (
        <div className="contact-container">
            <Header />
            <section id="card">
                <div className="contact">
                    <h1>#Let's_Talk</h1>
                    <h3>We are here to help and answer any question you might have.<br /> We look forward to hearing from you</h3>
                </div>
            </section>
            <section id="contact-page-content">
                <div id="contact-layout">
                    <div className="contact-form-section">
                        <p className="form-subheading">LEAVE A MESSAGE</p>
                        <br />
                        <h2 className="form-heading">We love to hear <br /><br /><br /> from you</h2>
                        <form className="contact-form" action="/submit-form" method="POST">
                            <br />
                            <input type="text" name="name" id="name" placeholder="Your Name" required />
                            <br />
                            <input type="email" name="email" id="email" placeholder="E-mail" required />
                            <br />
                            <input type="text" name="subject" id="subject" placeholder="Subject" />
                            <br />
                            <textarea name="message" id="message" cols="30" rows="10" placeholder="Your Message" required></textarea>
                            <br />
                            <button type="submit" className="submit-btn">Submit</button>
                        </form>
                    </div>
                    <div className="contact-details-section">
                        <div className="contact-card">
                            <div className="contact-img">
                                <img src="images/Extras/A.png.jpeg" alt="Ayyan" />
                            </div>
                            <div className="contact-info">
                                <h3><b> <p className="name">Ayyan Muqadam</p></b></h3>
                                <p className="title">Senior Manager</p>
                                <p className="details">Phone: +91 98765 43210</p>
                                <p className="details">Email: ayyan_muqadam@gmail.com</p>
                            </div>
                        </div>
                        <div className="contact-card">
                            <div className="contact-img">
                                <img src="images/Extras/D.jpeg" alt="Drishti" />
                            </div>
                            <div className="contact-info">
                                <h3><b> <p className="name">Drishti More</p></b></h3>
                                <p className="title">Senior Manager</p>
                                <p className="details">Phone: +91 98765 43211</p>
                                <p className="details">Email: drishti.more@gmail.com</p>
                            </div>
                        </div>
                        <div className="contact-card">
                            <div className="contact-img">
                                <img src="images/Extras/B.jpeg" alt="Bishnupriya" />
                            </div>
                            <div className="contact-info">
                                <h3><b><p className="name">Bishnupriya Mohapatra</p></b></h3>
                                <p className="title">Senior Manager</p>
                                <p className="details">Phone: +91 98765 43212</p>
                                <p className="details">Email: bishnupriya_mohapatra@gmail.com</p>
                            </div>
                        </div>
                        <div className="contact-card">
                            <div className="contact-img">
                                <img src="images/Extras/S.jpeg" alt="Sakshi" />
                            </div>
                            <div className="contact-info">
                                <h3><b> <p className="name">Sakshi Palankar</p></b></h3>
                                <p className="title">Senior Manager</p>
                                <p className="details">Phone: +91 98765 43213</p>
                                <p className="details">Email: sakshi.palankar@gmail.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <div className="info">
                <div className="info-text">
                    <h5>Get in Touch</h5>
                    <h1><p>Visit one of our agency locations or Contact us Now</p></h1>
                    <h3>Head Office</h3>
                    <p><i>83-b/54/Kavery Adhyapak Vinoba bhave Nagar Kurla(W) Mumbai-70</i></p>
                    <h3>Phone:</h3> +91 9320153664 /<br /> +91 7738993187
                    <h3>Email: support@C&B.com</h3>
                    <h3><Link to="/">www.C&B.com</Link></h3>
                </div>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.8691860104527!2d72.88080667502727!3d19.069488282133705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c891235c5345%3A0x40947d286223a06c!2sTeachers%20Colony%20Ground%2C%20Kurla!5e0!3m2!1sen!2sin!4v1759568954467!5m2!1sen!2sin" width="600" height="450" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
            <Footer />
        </div>
    );
};

export default ContactPage;