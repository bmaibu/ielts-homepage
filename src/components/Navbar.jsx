import React from 'react';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <div className="logo">
                        <i className="fas fa-graduation-cap"></i>
                        <span>IELTS Pro</span>
                    </div>
                    
                    <ul className="nav-links">
                        <li><a href="#home">Home</a></li>
                        <li><a href="#courses">Courses</a></li>
                        <li><a href="#features">Features</a></li>
                        <li><a href="#testimonials">Testimonials</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                    
                    <div className="nav-buttons">
                        <button className="btn btn-outline">Login</button>
                        <button className="btn btn-primary">Sign Up</button>
                    </div>
                    
                    <button className="mobile-menu-btn">
                        <i className="fas fa-bars"></i>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;