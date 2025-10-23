import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-column">
                        <h3>IELTS Pro</h3>
                        <p>Your trusted partner for IELTS preparation. We provide comprehensive resources and expert guidance to help you achieve your target band score.</p>
                        <div className="social-links">
                            <a href="#"><i className="fab fa-facebook-f"></i></a>
                            <a href="#"><i className="fab fa-twitter"></i></a>
                            <a href="#"><i className="fab fa-instagram"></i></a>
                            <a href="#"><i className="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                    
                    <div className="footer-column">
                        <h3>Quick Links</h3>
                        <ul className="footer-links">
                            <li><a href="#home">Home</a></li>
                            <li><a href="#courses">Courses</a></li>
                            <li><a href="#features">Features</a></li>
                            <li><a href="#testimonials">Testimonials</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>
                    
                    <div className="footer-column">
                        <h3>Courses</h3>
                        <ul className="footer-links">
                            <li><a href="#">IELTS Academic</a></li>
                            <li><a href="#">IELTS General</a></li>
                            <li><a href="#">Speaking Mastery</a></li>
                            <li><a href="#">Writing Workshop</a></li>
                            <li><a href="#">Intensive Crash Course</a></li>
                        </ul>
                    </div>
                    
                    <div className="footer-column">
                        <h3>Contact Us</h3>
                        <ul className="contact-info">
                            <li><i className="fas fa-map-marker-alt"></i> 123 Education Street, Learning City</li>
                            <li><i className="fas fa-phone"></i> +1 (555) 123-4567</li>
                            <li><i className="fas fa-envelope"></i> info@ieltspro.com</li>
                            <li><i className="fas fa-clock"></i> Mon-Fri: 9AM-6PM</li>
                        </ul>
                    </div>
                </div>
                
                <div className="footer-bottom">
                    <p>&copy; 2023 IELTS Pro. All rights reserved || MAIBU.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
