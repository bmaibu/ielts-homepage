import React from 'react';

const FeaturesSection = () => {
    const features = [
        {
            icon: "fas fa-microphone-alt",
            title: "Speaking Practice",
            description: "Practice with AI-powered speaking tests and get instant feedback on pronunciation, fluency, and vocabulary."
        },
        {
            icon: "fas fa-file-alt",
            title: "Mock Tests",
            description: "Take full-length mock tests that simulate the real IELTS exam environment with detailed performance analysis."
        },
        {
            icon: "fas fa-robot",
            title: "AI Band Score",
            description: "Get accurate band score predictions using our advanced AI algorithms trained on thousands of test results."
        },
        {
            icon: "fas fa-chalkboard-teacher",
            title: "Expert Tutors",
            description: "Learn from certified IELTS experts with years of experience in helping students achieve their target scores."
        }
    ];

    return (
        <section className="features" id="features">
            <div className="container">
                <div className="section-title">
                    <h2>Why Choose IELTS Pro?</h2>
                    <p>Our comprehensive approach to IELTS preparation combines technology with expert guidance for maximum results.</p>
                </div>
                
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div className="feature-card" key={index}>
                            <div className="feature-icon">
                                <i className={feature.icon}></i>
                            </div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;