import './Testimonials.css';

const Testimonials = () => {
    const testimonials = [
        {
            name: 'Sarah Johnson',
            company: 'TechStart Inc.',
            role: 'CEO',
            rating: 5,
            text: 'Absolutely outstanding work! The website exceeded our expectations in every way. Professional, responsive, and delivered on time.',
            avatar: '👩'
        },
        {
            name: 'Michael Chen',
            company: 'Digital Solutions Co.',
            role: 'Marketing Director',
            rating: 5,
            text: 'Incredible attention to detail and design sense. Our new website has significantly improved our online presence and conversion rates.',
            avatar: '👨'
        },
        {
            name: 'Emma Williams',
            company: 'Creative Agency',
            role: 'Founder',
            rating: 5,
            text: 'A true professional who understands both aesthetics and functionality. Highly recommend for any web development project!',
            avatar: '👩‍💼'
        }
    ];

    return (
        <section id="testimonials" className="section testimonials">
            <div className="container">
                <h2 className="section-title fade-in-up">Client Testimonials</h2>
                <p className="section-subtitle fade-in-up">
                    What clients say about working with me
                </p>

                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="testimonial-card card fade-in-up">
                            <div className="rating">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <span key={i} className="star">⭐</span>
                                ))}
                            </div>

                            <p className="testimonial-text">"{testimonial.text}"</p>

                            <div className="testimonial-author">
                                <div className="author-avatar">{testimonial.avatar}</div>
                                <div className="author-info">
                                    <h4>{testimonial.name}</h4>
                                    <p>{testimonial.role} at {testimonial.company}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
