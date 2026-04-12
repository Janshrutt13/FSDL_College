import './Projects.css';

function Projects() {
  const projects = [
    {
      title: 'LocalLens - Full-stack Hyperlocal Marketplace',
      tech: 'React, PostgreSQL, TypeScript, TanStack Router',
      date: 'March 2025 – April 2025',
      github: 'https://github.com/Janshrutt13/locallens.git',
      highlights: [
        'Full-stack marketplace allowing users to post services, discover services, chat with providers, and leave reviews',
        'Integrated secure authentication flow using LocalLens Auth with session persistence, protected routes, and automatic token refresh',
        'Built scalable community chat system with channels, member roles, message pagination, and media/file upload support'
      ]
    },
    {
      title: 'Dev-Ex (Full-Stack Developer Platform)',
      tech: 'Next.js, Node.js, Express.js, MongoDB, Docker',
      date: 'October 2025 – November 2025',
      github: 'https://github.com/Janshrutt13/dev-ex.git',
      highlights: [
        'Designed and built full-stack logging platform enabling developers to track daily progress, maintain coding streaks, and participate in community challenges',
        'Implemented collaboration system with project posting, join requests, author-only approvals, and persistent member-based chat',
        'Developed JWT + OAuth 2.0 authentication workflow with secure sessions, encrypted password management, and profile-linked user interactions',
        'Containerized platform using Docker'
      ]
    },
    {
      title: 'Adaptive Rate Limiter & Security Analytics Dashboard',
      tech: 'Node.js, Express.js, Redis, React, Tailwind CSS',
      date: 'January 2026 – February 2026',
      github: 'https://github.com/Janshrutt13/rate-limiter.git',
      highlights: [
        'Designed high-performance adaptive rate-limiting system using Redis and sliding window algorithms, handling 1k+ requests/sec with constant-time operations',
        'Built dynamic risk-scoring engine reducing repeated abuse by up to 80% through progressive IP blocking, adaptive thresholds, and automated risk decay',
        'Developed admin analytics dashboard visualizing real-time security metrics including total requests, rate-limited requests, blocked IPs, and top offending clients',
        'Engineered Redis-backed time-series aggregation APIs with TTL-based cleanup, reducing memory overhead by 60% compared to naive per-request logging'
      ]
    }
  ];

  return (
    <section className="projects">
      <h2>Projects</h2>
      <div className="projects-list">
        {projects.map((project, idx) => (
          <div key={idx} className="project-card">
            <div className="project-header">
              <div>
                <h3>{project.title}</h3>
                <p className="project-tech">{project.tech}</p>
              </div>
              <div className="project-meta">
                <span className="project-date">{project.date}</span>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="github-link">GitHub</a>
              </div>
            </div>
            <ul className="project-highlights">
              {project.highlights.map((highlight, i) => (
                <li key={i}>{highlight}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
