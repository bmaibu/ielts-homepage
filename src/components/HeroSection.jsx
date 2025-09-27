import React from 'react';

const HeroSection = () => {
    return (
        <section className="hero" id="home">
            <div className="container">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1>Achieve Your Dream IELTS Score with Expert Guidance</h1>
                        <p>Join thousands of successful students who have improved their IELTS band scores with our proven methods and personalized coaching.</p>
                        <div className="hero-buttons">
                            <button className="btn btn-primary">Start Free Trial</button>
                            <button className="btn btn-outline">View Courses</button>
                        </div>
                    </div>
                    <div className="hero-image">
                        <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Students learning" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;