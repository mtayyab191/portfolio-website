import './Services.css';

const Services = () => {
    const services = [
        {
            icon: '🎨',
            title: 'UI/UX Design',
            description: 'Creating intuitive and visually stunning interfaces that enhance user engagement and drive conversions.',
            features: ['Wireframing', 'Prototyping', 'User Research', 'Design Systems']
        },
        {
            icon: '💻',
            title: 'Frontend Development',
            description: 'Building responsive, performant websites using modern frameworks like React, Vue, and Next.js.',
            features: ['React/Vue/Angular', 'Responsive Design', 'Performance Optimization', 'SEO Best Practices']
        },
        {
            icon: '⚙️',
            title: 'Backend Integration',
            description: 'Seamless API integration and database management for dynamic, data-driven applications.',
            features: ['RESTful APIs', 'Database Design', 'Authentication', 'Third-party Integrations']
        },
        {
            icon: '🚀',
            title: 'Hosting & Deployment',
            description: 'Reliable hosting solutions and automated deployment pipelines for smooth operations.',
            features: ['Cloud Hosting', 'CI/CD Pipelines', 'Domain Setup', 'SSL Certificates']
        },
        {
            icon: '📱',
            title: 'Website Management',
            description: 'Ongoing maintenance, updates, and support to keep your website running smoothly.',
            features: ['Regular Updates', 'Security Monitoring', 'Bug Fixes', '24/7 Support']
        },
        {
            icon: '💼',
            title: 'Business Solutions',
            description: 'Complete digital solutions tailored to your business needs and growth objectives.',
            features: ['E-commerce Solutions', 'CMS Integration', 'Analytics Setup', 'Digital Strategy']
        }
    ];

    return (
        <section id="services" className="section services">
            <div className="container">
                <h2 className="section-title fade-in-up">Services I Offer</h2>
                <p className="section-subtitle fade-in-up">
                    Comprehensive web development solutions to bring your vision to life
                </p>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card card fade-in-up">
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p className="service-description">{service.description}</p>

                            <ul className="service-features">
                                {service.features.map((feature, idx) => (
                                    <li key={idx}>
                                        <span className="check-icon">✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
