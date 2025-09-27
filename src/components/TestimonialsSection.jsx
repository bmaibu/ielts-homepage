import React from 'react';

const TestimonialsSection = () => {
    const testimonials = [
        {
            content: "I improved my band score from 6.5 to 8.0 in just 3 months with IELTS Pro. The personalized feedback and mock tests were incredibly helpful!",
            author: "Sarah Johnson",
            score: "Band 8.0",
            initial: "S"
        },
        {
            content: "The AI speaking practice feature helped me overcome my fear of speaking English. My fluency improved dramatically in just a few weeks.",
            author: "Ahmed Hassan",
            score: "Band 7.5",
            initial: "A"
        },
        {
            content: "As a working professional, I needed flexible study options. IELTS Pro's online platform allowed me to prepare effectively around my schedule.",
            author: "Maria Rodriguez",
            score: "Band 8.5",
            initial: "M"
        }
    ];

    return (
        <section className="testimonials" id="testimonials">
            <div className="container">
                <div className="section-title">
                    <h2>Success Stories</h2>
                    <p>Hear from our students who achieved their dream IELTS scores with our guidance.</p>
                </div>
                
                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <div className="testimonial-card" key={index}>
                            <div className="testimonial-content">
                                "{testimonial.content}"
                            </div>
                            <div className="testimonial-author">
                                <div className="author-avatar">
                                    {testimonial.initial}
                                </div>
                                <div className="author-info">
                                    <h4>{testimonial.author}</h4>
                                    <p>Achieved {testimonial.score}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;