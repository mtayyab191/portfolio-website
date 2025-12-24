import { useEffect, useRef } from 'react';
import './Process.css';

const Process = () => {
    const processSteps = [
        {
            number: '01',
            title: 'Discovery & Planning',
            description: 'We start by understanding your business goals, target audience, and project requirements to create a solid foundation.',
            deliverables: [
                'Requirements Analysis',
                'Competitor Research',
                'Project Roadmap',
                'Technology Stack Selection'
            ],
            duration: '2-3 days'
        },
        {
            number: '02',
            title: 'UI/UX Design',
            description: 'Creating beautiful, intuitive designs that align with your brand and provide excellent user experience.',
            deliverables: [
                'Wireframes & Mockups',
                'Design System',
                'Responsive Layouts',
                'Interactive Prototypes'
            ],
            duration: '3-5 days'
        },
        {
            number: '03',
            title: 'Frontend Development',
            description: 'Building pixel-perfect, responsive interfaces using modern technologies and best practices.',
            deliverables: [
                'React Components',
                'Responsive Design',
                'Animations & Interactions',
                'Performance Optimization'
            ],
            tech: ['React', 'CSS3', 'JavaScript', 'Vite'],
            duration: '5-7 days'
        },
        {
            number: '04',
            title: 'Backend Integration',
            description: 'Seamlessly connecting your frontend with robust backend systems and third-party services.',
            deliverables: [
                'API Integration',
                'Database Setup',
                'Authentication',
                'Content Management'
            ],
            tech: ['Node.js', 'MongoDB', 'Express', 'REST API'],
            duration: '4-6 days'
        },
        {
            number: '05',
            title: 'Testing & Launch',
            description: 'Ensuring everything works perfectly before going live and providing ongoing support.',
            deliverables: [
                'Quality Assurance',
                'Browser Testing',
                'Deployment Setup',
                'Post-Launch Support'
            ],
            duration: '2-3 days'
        }
    ];

    const timelinePhases = [
        { phase: 'Discovery Phase', duration: '2-3 days' },
        { phase: 'Design Phase', duration: '3-5 days' },
        { phase: 'Development Phase', duration: '5-7 days' },
        { phase: 'Integration Phase', duration: '4-6 days' },
        { phase: 'Launch Phase', duration: '2-3 days' }
    ];

    useEffect(() => {
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.process-step, .timeline-item').forEach(el => {
            observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section id="process" className="section process">
            <div className="container">
                <h2 className="section-title fade-in-up">My Web Design Process</h2>
                <p className="section-subtitle fade-in-up">
                    A systematic approach to delivering exceptional results
                </p>

                <div className="process-steps">
                    {processSteps.map((step, index) => (
                        <div key={index} className="process-step">
                            <div className="step-number-badge">
                                <span className="step-number">{step.number}</span>
                            </div>

                            <div className="step-content card">
                                <h3>{step.title}</h3>
                                <p className="step-description">{step.description}</p>

                                <div className="step-deliverables">
                                    <h4>Deliverables:</h4>
                                    <ul>
                                        {step.deliverables.map((item, idx) => (
                                            <li key={idx}>
                                                <span className="check-icon">✓</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {step.tech && (
                                    <div className="tech-pills">
                                        {step.tech.map((tech, idx) => (
                                            <span key={idx} className="tech-pill">{tech}</span>
                                        ))}
                                    </div>
                                )}

                                <div className="step-duration">
                                    <span className="duration-icon">⏱️</span>
                                    <span>{step.duration}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="project-timeline-section">
                    <h3 className="timeline-title">Project Timeline</h3>
                    <p className="timeline-subtitle">Complete end-to-end delivery in 16-24 days</p>

                    <div className="timeline-container">
                        <div className="timeline-line"></div>
                        {timelinePhases.map((phase, index) => (
                            <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                                <div className="timeline-dot"></div>
                                <div className="timeline-content">
                                    <h4>{phase.phase}</h4>
                                    <p>{phase.duration}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
