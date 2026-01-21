import { Heart, Cpu, Terminal, Zap, Shield, Copyright } from 'lucide-react';

const CyberFooter = () => {
  const currentYear = new Date().getFullYear();
  
  const quickLinks = [
    { label: '// HOME', section: 'home' },
    { label: '// ABOUT', section: 'about' },
    { label: '// SKILLS', section: 'skills' },
    { label: '// PROJECTS', section: 'projects' },
    { label: '// CONTACT', section: 'contact' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const systemStats = [
    { label: 'UPTIME', value: '99.9%', color: '#00f3ff' },
    { label: 'RESPONSE_TIME', value: '<50ms', color: '#9d00ff' },
    { label: 'SECURITY_LEVEL', value: 'A++', color: '#00ff9d' },
    { label: 'DATA_ENCRYPTED', value: '100%', color: '#fff000' }
  ];

  return (
    <footer style={{
      background: 'linear-gradient(135deg, #050508 0%, #0a0a12 100%)',
      position: 'relative',
      borderTop: '1px solid rgba(0, 243, 255, 0.1)'
    }}>
      {/* Footer Top Pattern */}
      <div style={{
        height: '2px',
        background: 'linear-gradient(90deg, transparent, #00f3ff, #9d00ff, transparent)',
        opacity: 0.5
      }} />

      <div className="container" style={{ padding: '4rem 0' }}>
        {/* Footer Content */}
        <div className="grid grid-cols-1 gap-lg" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* System Status */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1rem',
            marginBottom: '3rem'
          }}>
            {systemStats.map((stat, index) => (
              <div 
                key={index}
                style={{
                  padding: '1.5rem',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: `1px solid ${stat.color}20`,
                  borderRadius: '12px',
                  textAlign: 'center',
                  animation: `fadeIn ${1 + index * 0.2}s ease-out`
                }}
              >
                <div style={{
                  fontSize: '2rem',
                  color: stat.color,
                  fontFamily: "'Orbitron', monospace",
                  fontWeight: 700,
                  marginBottom: '0.5rem',
                  textShadow: `0 0 10px ${stat.color}`
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: '0.875rem',
                  color: '#8a8ac4',
                  fontFamily: "'JetBrains Mono', monospace"
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Main Footer Content */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '3rem',
            marginBottom: '3rem'
          }}>
            {/* Brand Info */}
            <div style={{ animation: 'fadeIn 1.2s ease-out' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #00f3ff, #9d00ff)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <Terminal size={20} />
                </div>
                <div>
                  <div style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    fontFamily: "'Orbitron', monospace",
                    background: 'linear-gradient(90deg, #00f3ff, #9d00ff)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    letterSpacing: '1px'
                  }}>
                    ABDUL_GHANI
                  </div>
                  <div style={{
                    fontSize: '0.75rem',
                    color: '#8a8ac4',
                    fontFamily: "'JetBrains Mono', monospace"
                  }}>
                    CYBER_TECHNOLOGIST
                  </div>
                </div>
              </div>
              
              <p style={{
                color: '#b0b0ff',
                fontSize: '0.95rem',
                lineHeight: '1.8',
                marginBottom: '1.5rem',
                fontFamily: "'JetBrains Mono', monospace"
              }}>
                BUILDING_THE_FUTURE_OF_SOFTWARE_WITH_AI_INTEGRATION_AND_ADVANCED_TECHNOLOGIES.
                SPECIALIZING_IN_AUTONOMOUS_SYSTEMS_AND_ENTERPRISE_ARCHITECTURES.
              </p>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{
                  padding: '0.5rem 1rem',
                  background: 'rgba(0, 243, 255, 0.1)',
                  border: '1px solid rgba(0, 243, 255, 0.3)',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  color: '#00f3ff',
                  fontFamily: "'JetBrains Mono', monospace"
                }}>
                  SYSTEM_ONLINE
                </div>
                <div style={{
                  padding: '0.5rem 1rem',
                  background: 'rgba(0, 255, 157, 0.1)',
                  border: '1px solid rgba(0, 255, 157, 0.3)',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  color: '#00ff9d',
                  fontFamily: "'JetBrains Mono', monospace"
                }}>
                  AI_ACTIVE
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div style={{ animation: 'fadeIn 1.4s ease-out' }}>
              <h4 style={{
                fontSize: '1.125rem',
                color: '#fff000',
                fontFamily: "'Orbitron', monospace",
                marginBottom: '1.5rem',
                textTransform: 'uppercase'
              }}>
                // NAVIGATION
              </h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {quickLinks.map((link, index) => (
                  <button
                    key={index}
                    onClick={() => scrollToSection(link.section)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#8a8ac4',
                      textAlign: 'left',
                      padding: '0.5rem 0',
                      fontSize: '0.95rem',
                      fontFamily: "'JetBrains Mono', monospace",
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#00f3ff';
                      e.currentTarget.style.transform = 'translateX(5px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#8a8ac4';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    <Zap size={12} />
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div style={{ animation: 'fadeIn 1.6s ease-out' }}>
              <h4 style={{
                fontSize: '1.125rem',
                color: '#00ff9d',
                fontFamily: "'Orbitron', monospace",
                marginBottom: '1.5rem',
                textTransform: 'uppercase'
              }}>
                // ACTIVE_TECH
              </h4>
              
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginBottom: '1.5rem'
              }}>
                {['.NET', 'REACT', 'AI/ML', 'AZURE', 'SQL', 'DOCKER', 'PYTHON', 'TS'].map((tech, index) => (
                  <span
                    key={index}
                    style={{
                      padding: '0.25rem 0.75rem',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      color: '#b0b0ff',
                      fontFamily: "'JetBrains Mono', monospace"
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div style={{
                padding: '1rem',
                background: 'rgba(157, 0, 255, 0.05)',
                border: '1px solid rgba(157, 0, 255, 0.2)',
                borderRadius: '8px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#9d00ff',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.875rem'
                }}>
                  <Shield size={14} />
                  SECURE_CONNECTION_ACTIVE
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div style={{
            paddingTop: '2rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            textAlign: 'center',
            animation: 'fadeIn 1.8s ease-out'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              color: '#8a8ac4',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.875rem',
              marginBottom: '0.5rem'
            }}>
              <Copyright size={14} />
              {currentYear} ABDUL_GHANI. ALL_SYSTEMS_OPERATIONAL.
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.25rem',
              color: '#ff003c',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.75rem'
            }}>
              BUILT_WITH <Heart size={12} style={{ animation: 'pulse 2s ease-in-out infinite' }} /> 
              USING_REACT_AND_CYBER_TECHNOLOGY
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scanline */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(90deg, #00f3ff, transparent)',
        opacity: 0.3
      }} />
    </footer>
  );
};

export default CyberFooter;