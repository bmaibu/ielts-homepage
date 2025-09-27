import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import './index.css';

const App = () => {
    return (
        <div>
            <Navbar />
            <HeroSection />
            <FeaturesSection />
            <TestimonialsSection />
            <Footer />
        </div>
    );
};

export default App;