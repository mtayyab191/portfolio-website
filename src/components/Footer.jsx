import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3 className="gradient-text">TAYYAB YOUNAS</h3>
                        <p>
                            Professional web development and business solutions that drive results.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#portfolio">Portfolio</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Services</h4>
                        <ul className="footer-links">
                            <li><a href="#services">UI/UX Design</a></li>
                            <li><a href="#services">Frontend Development</a></li>
                            <li><a href="#services">Backend Integration</a></li>
                            <li><a href="#services">Hosting & Deployment</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Connect</h4>
                        <ul className="footer-links">
                            <li><a href="#contact">Contact</a></li>
                            <li><a href="#">LinkedIn</a></li>
                            <li><a href="#">GitHub</a></li>
                            <li><a href="#">Twitter</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} Tayyab Younas. All rights reserved.</p>
                    <p>Crafted with ❤️ and modern web technologies</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
