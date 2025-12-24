import { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
    const [typedText, setTypedText] = useState('');
    const fullText = 'Converts';

    useEffect(() => {
        let currentIndex = 0;
        const typingInterval = setInterval(() => {
            if (currentIndex <= fullText.length) {
                setTypedText(fullText.substring(0, currentIndex));
                currentIndex++;
            } else {
                setTimeout(() => {
                    currentIndex = 0;
                }, 2000);
            }
        }, 150);

        return () => clearInterval(typingInterval);
    }, []);

    return (
        <section id="home" className="hero">
            <div className="hero-background">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>

            <div className="container">
                <div className="hero-content fade-in-up">
                    <div className="hero-badge">
                        <span className="badge-icon">✨</span>
                        Professional Web Development
                    </div>

                    <h1>
                        Professional Web Design
                        <br />
                        <span className="gradient-text">That {typedText}<span className="typing-cursor">|</span></span>
                    </h1>

                    <p className="hero-description">
                        I design, develop, and deploy stunning business websites with seamless UI/UX,
                        robust backends, and reliable hosting solutions. Let's build something amazing together.
                    </p>

                    <div className="hero-cta">
                        <a href="#portfolio" className="btn btn-primary">
                            View My Work
                        </a>
                        <a href="#contact" className="btn btn-secondary">
                            Get Quote
                        </a>
                    </div>

                    <div className="hero-stats">
                        <div className="stat">
                            <h3 className="gradient-text">50+</h3>
                            <p>Projects Completed</p>
                        </div>
                        <div className="stat">
                            <h3 className="gradient-text">2+</h3>
                            <p>Years Experience</p>
                        </div>
                        <div className="stat">
                            <h3 className="gradient-text">100%</h3>
                            <p>Client Satisfaction</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="scroll-indicator">
                <div className="mouse"></div>
                <p>Scroll Down</p>
            </div>
        </section>
    );
};

export default Hero;
