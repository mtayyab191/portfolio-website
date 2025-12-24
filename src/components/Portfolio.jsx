import './Portfolio.css';

const Portfolio = () => {
    const projects = [
        {
            title: 'E-Commerce Platform',
            description: 'Modern online store with seamless checkout and inventory management',
            tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            gradient: 'var(--gradient-primary)'
        },
        {
            title: 'Corporate Website',
            description: 'Professional business website with CMS integration',
            tech: ['Next.js', 'Tailwind', 'Strapi', 'AWS'],
            gradient: 'var(--gradient-secondary)'
        },
        {
            title: 'SaaS Dashboard',
            description: 'Analytics dashboard with real-time data visualization',
            tech: ['React', 'D3.js', 'Express', 'PostgreSQL'],
            gradient: 'var(--gradient-accent)'
        },
        {
            title: 'Restaurant Website',
            description: 'Beautiful restaurant site with online reservation system',
            tech: ['Vue.js', 'Firebase', 'Stripe', 'Google Maps'],
            gradient: 'var(--gradient-primary)'
        },
        {
            title: 'Portfolio Website',
            description: 'Creative portfolio with stunning animations and transitions',
            tech: ['React', 'Three.js', 'GSAP', 'Netlify'],
            gradient: 'var(--gradient-secondary)'
        },
        {
            title: 'Healthcare App',
            description: 'Patient management system with appointment scheduling',
            tech: ['React', 'Node.js', 'MySQL', 'Docker'],
            gradient: 'var(--gradient-accent)'
        }
    ];

    return (
        <section id="portfolio" className="section portfolio">
            <div className="container">
                <h2 className="section-title fade-in-up">Featured Projects</h2>
                <p className="section-subtitle fade-in-up">
                    A showcase of recent work and successful client deliveries
                </p>

                <div className="portfolio-grid">
                    {projects.map((project, index) => (
                        <div key={index} className="portfolio-card card fade-in-up">
                            <div className="portfolio-image" style={{ background: project.gradient }}>
                                <div className="portfolio-overlay">
                                    <button className="btn btn-primary">View Details</button>
                                </div>
                            </div>

                            <div className="portfolio-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>

                                <div className="tech-tags">
                                    {project.tech.map((tech, idx) => (
                                        <span key={idx} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
