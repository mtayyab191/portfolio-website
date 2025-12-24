import { useState } from 'react';
import './Packages.css';

const Packages = () => {
    const [currency, setCurrency] = useState('USD');

    const packages = [
        {
            name: 'Basic',
            tagline: 'Perfect for startups',
            priceUSD: 299,
            pricePKR: 85000,
            features: [
                'Single Page Website',
                'Responsive Design',
                'Contact Form',
                'Social Media Integration',
                'Basic SEO Setup',
                '1 Month Support',
                '3 Revisions'
            ],
            popular: false
        },
        {
            name: 'Professional',
            tagline: 'Most Popular Choice',
            priceUSD: 599,
            pricePKR: 170000,
            features: [
                'Up to 5 Pages',
                'Premium Responsive Design',
                'Contact & Quote Forms',
                'Social Media Integration',
                'Advanced SEO Optimization',
                'Google Analytics Setup',
                'WhatsApp Integration',
                '3 Months Support',
                '5 Revisions',
                'Fast Loading Speed'
            ],
            popular: true
        },
        {
            name: 'Enterprise',
            tagline: 'Complete Solution',
            priceUSD: 999,
            pricePKR: 285000,
            features: [
                'Unlimited Pages',
                'Custom Design & Animations',
                'Advanced Forms & Features',
                'Full Social Integration',
                'Premium SEO Package',
                'Analytics & Tracking',
                'WhatsApp & Live Chat',
                'Backend Integration',
                'Database Setup',
                'Admin Panel',
                '6 Months Support',
                'Unlimited Revisions',
                'Priority Support'
            ],
            popular: false
        }
    ];

    const getPrice = (pkg) => {
        return currency === 'USD'
            ? `$${pkg.priceUSD}`
            : `Rs ${pkg.pricePKR.toLocaleString()}`;
    };

    return (
        <section id="packages" className="section packages">
            <div className="container">
                <h2 className="section-title fade-in-up">Pricing Packages</h2>
                <p className="section-subtitle fade-in-up">
                    Choose the perfect package for your business needs
                </p>

                <div className="currency-toggle fade-in-up">
                    <button
                        className={currency === 'USD' ? 'active' : ''}
                        onClick={() => setCurrency('USD')}
                    >
                        USD ($)
                    </button>
                    <button
                        className={currency === 'PKR' ? 'active' : ''}
                        onClick={() => setCurrency('PKR')}
                    >
                        PKR (Rs)
                    </button>
                </div>

                <div className="packages-grid">
                    {packages.map((pkg, index) => (
                        <div
                            key={index}
                            className={`package-card card ${pkg.popular ? 'popular' : ''}`}
                        >
                            {pkg.popular && (
                                <div className="popular-badge">
                                    <span>⭐ Most Popular</span>
                                </div>
                            )}

                            <div className="package-header">
                                <h3>{pkg.name}</h3>
                                <p className="package-tagline">{pkg.tagline}</p>
                                <div className="package-price">
                                    <span className="price">{getPrice(pkg)}</span>
                                    <span className="period">one-time</span>
                                </div>
                            </div>

                            <div className="package-features">
                                <ul>
                                    {pkg.features.map((feature, idx) => (
                                        <li key={idx}>
                                            <span className="check-icon">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <a href="#contact" className="btn btn-primary package-cta">
                                Get Started
                            </a>
                        </div>
                    ))}
                </div>

                <div className="packages-note fade-in-up">
                    <p>
                        💡 All packages include free hosting setup and SSL certificate.
                        Custom requirements? <a href="#contact">Contact us</a> for a personalized quote.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Packages;
