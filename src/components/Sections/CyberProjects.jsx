import { ExternalLink, Github, Eye, Brain, Zap, Cpu, Database, Cloud, Lock, Rocket } from 'lucide-react';

const CyberProjects = () => {
  const projects = [
    {
      title: 'Time-Challenger-game-using-React',
      description: 'Race against a digital clock in this React-powered time attack game where every second counts and reflexes are pushed to the limit.',
      tech: ['.NET_CORE', 'REACT_TS', 'SQL_SERVER'],
      github: 'https://github.com/ag101454/Time-Challenger-game-using-React',
      icon: <Brain />,
      color: '#00f3ff',
      status: 'ACTIVE'
    },
    {
      title: 'Project-Manager-Website-React',
      description: 'Streamline your workflow with this React-based project manager featuring task tracking, team collaboration, and real-time progress visualization.',
      tech: ['VERCEL', 'REACT', 'TAILWIND', 'GITHUB_ACTIONS'],
      github: 'https://github.com/ag101454/Project-Manager-Website-React',
      live: 'https://project-manager-website-react.vercel.app/',
      icon: <Zap />,
      color: '#9d00ff',
      status: 'DEPLOYED'
    },
    {
      title: 'Quiz-App-React-Project',
      description: 'Test your knowledge with this interactive React quiz app featuring dynamic scoring, timed questions, and instant feedback.',
      tech: ['TYPESCRIPT', 'OPENAI_API', 'VS_CODE', 'REACT', 'NODE_JS'],
      github: 'https://github.com/ag101454/Quiz-App-React-Project',
      icon: <Cpu />,
      color: '#ff00ff',
      status: 'BETA'
    },
    {
      title: 'Student-Registration-Form .NET Application',
      description: 'Efficient .NET application for comprehensive student data management with secure CRUD operations, validation, and database integration.',
      tech: ['ASP.NET', 'Visuakl Studio Community', 'MVC ', 'C Sharp'],
      github: 'https://github.com/ag101454/Student-Registration-Form',
      icon: <Lock />,
      color: '#00ff9d',
      status: 'ACTIVE'
    },
    {
      title: 'REAL-TIME_ANALYTICS',
      description: 'BUSINESS_INTELLIGENCE_DASHBOARD_WITH_AI-POWERED_INSIGHTS_AND_REAL-TIME_FORECASTING',
      tech: ['.NET_6', 'REACT', 'D3.JS', 'SIGNALR', 'REDIS'],
      github: 'https://github.com/ag101454/Place-Piker-React-Application',
      icon: <Database />,
      color: '#fff000',
      status: 'DEPLOYED'
    },
    {
      title: 'LeaveManagementSystem-with-authentication',
      description: 'Secure .NET leave management system with role-based authentication, approval workflows, and automated leave balance tracking.',
      tech: ['C Sharp', 'Visual Studio Community', 'ASP.NET CORE MVC', 'RESTAPI', 'Entity Framework'],
      github: 'https://github.com/ag101454/LeaveManagementSystem-with-authentication',
      icon: <Rocket />,
      color: '#ff003c',
      status: 'RESEARCH'
    }
  ];

  const statusColors = {
    'ACTIVE': '#00ff9d',
    'DEPLOYED': '#00f3ff',
    'BETA': '#fff000',
    'RESEARCH': '#ff003c'
  };

  return (
    <section id="projects" className="section" style={{
      background: 'linear-gradient(135deg, #0a0a12 0%, #12121a 100%)',
      position: 'relative'
    }}>
      {/* Circuit Board Pattern */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          radial-gradient(circle at 20% 30%, rgba(0, 243, 255, 0.03) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(157, 0, 255, 0.03) 0%, transparent 50%)
        `,
        opacity: 0.5
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <div style={{ marginBottom: '4rem', animation: 'fadeIn 1s ease-out' }}>
          <h2 className="gradient-text">// CYBER_PROJECTS</h2>
          <p style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            NEURAL_NETWORKS_DEPLOYED // SYSTEMS_ACTIVE // CODE_OPTIMIZED
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-lg" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {projects.map((project, index) => (
            <div 
              key={index}
              className="cyber-card"
              style={{
                animation: `fadeIn ${1.2 + index * 0.1}s ease-out`,
                border: `1px solid ${project.color}30`,
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Status Indicator */}
              <div style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                padding: '0.25rem 0.75rem',
                background: 'rgba(0, 0, 0, 0.5)',
                border: `1px solid ${statusColors[project.status]}`,
                borderRadius: '4px',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.75rem',
                color: statusColors[project.status],
                textShadow: `0 0 10px ${statusColors[project.status]}`,
                zIndex: 2
              }}>
                STATUS: {project.status}
              </div>

              {/* Project Header */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1.5rem',
                marginBottom: '1.5rem',
                paddingBottom: '1.5rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '12px',
                  background: `linear-gradient(135deg, ${project.color}, ${project.color}80)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  boxShadow: `0 0 20px ${project.color}`,
                  animation: 'pulse 3s ease-in-out infinite'
                }}>
                  {project.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    fontSize: '1.5rem', 
                    color: project.color,
                    fontFamily: "'Orbitron', monospace",
                    marginBottom: '0.5rem'
                  }}>
                    {project.title}
                  </h3>
                  <p style={{ 
                    color: '#b0b0ff', 
                    fontSize: '0.95rem',
                    fontFamily: "'JetBrains Mono', monospace",
                    lineHeight: '1.6',
                    textAlign: 'left'
                  }}>
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Tech Stack */}
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ 
                  color: '#8a8ac4',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.875rem',
                  marginBottom: '1rem'
                }}>
                  TECH_STACK:
                </div>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.75rem'
                }}>
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      style={{
                        padding: '0.5rem 1rem',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: `1px solid ${project.color}30`,
                        borderRadius: '6px',
                        color: '#cbd5e1',
                        fontSize: '0.85rem',
                        fontFamily: "'JetBrains Mono', monospace",
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = `linear-gradient(135deg, ${project.color}20, transparent)`;
                        e.currentTarget.style.borderColor = project.color;
                        e.currentTarget.style.color = project.color;
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = `0 5px 15px ${project.color}30`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                        e.currentTarget.style.borderColor = `${project.color}30`;
                        e.currentTarget.style.color = '#cbd5e1';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/*              {/* Action Buttons */}
              <div style={{
                display: 'flex',
                gap: '1rem',
                marginTop: 'auto'
              }}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: `1px solid ${project.color}50`,
                    borderRadius: '8px',
                    color: project.color,
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 500,
                    transition: 'all 0.3s ease',
                    flex: 1,
                    justifyContent: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `linear-gradient(135deg, ${project.color}20, ${project.color}10)`;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = `0 5px 20px ${project.color}40`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <Github size={16} />
                  VIEW_CODE
                </a>
                
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    background: `linear-gradient(135deg, ${project.color}, ${project.color}80)`,
                    border: 'none',
                    borderRadius: '8px',
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 600,
                    transition: 'all 0.3s ease',
                    flex: 1,
                    justifyContent: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = `0 5px 25px ${project.color}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <Eye size={16} />
                  LIVE_DEMO
                </a>
              </div>

              {/* Connection Lines Animation */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                pointerEvents: 'none',
                opacity: 0,
                transition: 'opacity 0.3s ease'
              }}>
                <svg width="100%" height="100%" style={{ position: 'absolute' }}>
                  <defs>
                    <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={project.color} stopOpacity="0" />
                      <stop offset="50%" stopColor={project.color} stopOpacity="0.5" />
                      <stop offset="100%" stopColor={project.color} stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,0 L100,100"
                    stroke={`url(#gradient-${index})`}
                    strokeWidth="1"
                    strokeDasharray="10,5"
                  />
                  <path
                    d="M100,0 L0,100"
                    stroke={`url(#gradient-${index})`}
                    strokeWidth="1"
                    strokeDasharray="10,5"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* View More Projects */}
        <div style={{
          textAlign: 'center',
          marginTop: '4rem',
          animation: 'fadeIn 2s ease-out'
        }}>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="cyber-btn cyber-btn-primary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1rem 2rem',
              fontSize: '1rem'
            }}
          >
            <ExternalLink size={20} />
            VIEW_ALL_PROJECTS_ON_GITHUB
          </a>
        </div>
      </div>
    </section>
  );
};

export default CyberProjects;