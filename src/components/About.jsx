import './About.css';

const About = () => {
    return (
        <section id="about" className="section about">
            <div className="container">
                <h2 className="section-title fade-in-up">About Me</h2>

                <div className="about-content">
                    <div className="about-image fade-in-up">
                        <div className="image-wrapper glass">
                            <div className="profile-placeholder">
                                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                                    <defs>
                                        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 1 }} />
                                            <stop offset="100%" style={{ stopColor: '#764ba2', stopOpacity: 1 }} />
                                        </linearGradient>
                                    </defs>
                                    <circle cx="100" cy="70" r="35" fill="url(#grad1)" />
                                    <path d="M50 150 Q100 120 150 150 L150 180 Q100 200 50 180 Z" fill="url(#grad1)" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="about-text fade-in-up">
                        <h3>Professional Website Developer & Business Solution Provider</h3>
                        <p>
                            With over 5 years of experience in web development, I specialize in creating
                            stunning and functional websites that help businesses thrive in the digital world.
                        </p>
                        <p>
                            My expertise spans across the entire development lifecycle - from initial UI/UX
                            design concepts to final deployment and hosting setup. I believe in delivering
                            not just code, but complete digital solutions that drive real business results.
                        </p>

                        <div className="expertise-grid">
                            <div className="expertise-item">
                                <div className="expertise-icon">🎨</div>
                                <div>
                                    <h4>UI/UX Design</h4>
                                    <p>Crafting intuitive and beautiful user experiences</p>
                                </div>
                            </div>

                            <div className="expertise-item">
                                <div className="expertise-icon">⚡</div>
                                <div>
                                    <h4>Frontend Development</h4>
                                    <p>Building responsive and performant interfaces</p>
                                </div>
                            </div>

                            <div className="expertise-item">
                                <div className="expertise-icon">🔧</div>
                                <div>
                                    <h4>Backend Integration</h4>
                                    <p>Seamless API integration and data management</p>
                                </div>
                            </div>

                            <div className="expertise-item">
                                <div className="expertise-icon">🚀</div>
                                <div>
                                    <h4>Deployment & Hosting</h4>
                                    <p>Reliable hosting and smooth deployment pipelines</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
