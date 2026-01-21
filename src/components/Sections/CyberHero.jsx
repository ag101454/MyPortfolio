import { useState, useEffect } from 'react';
import { Terminal, Cpu, Database, Cloud, ChevronDown, Zap, Brain, Code2 } from 'lucide-react';

const CyberHero = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [terminalText, setTerminalText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);
  
  const titles = [
    '> AI_INTEGRATION_ENGINEER',
    '> FULL_STACK_DEVELOPER',
    '> .NET_FRAMEWORK_EXPERT',
    '> REACT DEVELOPER',
    '> FUTURE_ARCHITECT'
  ];

  const typingText = "SYSTEM_INITIALIZED... LOADING_PORTFOLIO... READY_FOR_INTERACTION...";

  useEffect(() => {
    // Title rotation
    const titleInterval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % titles.length);
    }, 2000);

    // Terminal typing effect
    let charIndex = 0;
    const typingInterval = setInterval(() => {
      if (charIndex <= typingText.length) {
        setTerminalText(typingText.slice(0, charIndex));
        charIndex++;
      }
    }, 50);

    // Cursor blink
    const cursorInterval = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 500);

    return () => {
      clearInterval(titleInterval);
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  const stats = [
    { icon: <Brain />, value: '15+', label: 'AI_PROJECTS', color: '#00f3ff' },
    { icon: <Code2 />, value: '100K+', label: 'CODE_LINES', color: '#9d00ff' },
    { icon: <Cpu />, value: '12+', label: 'TECH_STACK', color: '#ff00ff' },
    { icon: <Zap />, value: '∞', label: 'INNOVATION', color: '#00ff9d' },
  ];

  const socialLinks = [
    { label: 'GITHUB', url: 'https://github.com/ag101454?tab=overview&from=2025-12-01&to=2025-12-31', color: '#ffffff' },
    { label: 'LINKEDIN', url: 'https://www.linkedin.com/in/abdul-ghani-687b0a376?utm_source=share_via&utm_content=profile&utm_medium=member_android', color: '#0A66C2' },
    { label: 'EMAIL', url: 'mailto:abdulghani4920@gmail.com', color: '#EA4335' },
  ];

  return (
    <section id="home" className="section" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Cyber Grid Background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(0, 243, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 243, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        backgroundPosition: 'center center',
        opacity: 0.3
      }} />

      {/* Glowing Orbs */}
      <div style={{
        position: 'absolute',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0, 243, 255, 0.15) 0%, transparent 70%)',
        filter: 'blur(60px)',
        left: '10%',
        top: '20%',
        animation: 'float 8s ease-in-out infinite'
      }} />
      
      <div style={{
        position: 'absolute',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(157, 0, 255, 0.15) 0%, transparent 70%)',
        filter: 'blur(60px)',
        right: '10%',
        bottom: '20%',
        animation: 'float 10s ease-in-out infinite reverse'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        {/* Terminal Header */}
        <div style={{
          background: 'rgba(10, 10, 18, 0.7)',
          border: '1px solid rgba(0, 243, 255, 0.3)',
          borderRadius: '12px',
          padding: '1rem 1.5rem',
          marginBottom: '2rem',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.875rem',
          color: '#00ff9d',
          maxWidth: '600px',
          margin: '0 auto 2rem',
          animation: 'fadeIn 1s ease-out'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
            <Terminal size={16} />
            <span style={{ color: '#00f3ff' }}>SYSTEM_TERMINAL</span>
            <div style={{ 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              background: '#00ff9d',
              animation: 'pulse 2s ease-in-out infinite' 
            }} />
          </div>
          <div style={{ color: '#8a8ac4' }}>
            {terminalText}
            <span style={{ 
              opacity: cursorVisible ? 1 : 0,
              color: '#00ff9d',
              fontWeight: 'bold'
            }}>
              █
            </span>
          </div>
        </div>

        {/* Main Title */}
        <h1 className="gradient-text" style={{
          marginBottom: '1rem',
          animation: 'fadeIn 1.2s ease-out',
          textShadow: '0 0 20px rgba(0, 243, 255, 0.5)'
        }}>
          ABDUL GHANI
        </h1>

        {/* Animated Title */}
        <div style={{
          height: '3rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '2rem',
          animation: 'fadeIn 1.4s ease-out'
        }}>
          <h2 style={{
            fontSize: 'clamp(1.5rem, 5vw, 2.25rem)',
            fontFamily: "'Orbitron', monospace",
            fontWeight: 600,
            color: '#00f3ff',
            textAlign: 'center',
            letterSpacing: '2px'
          }}>
            {titles[textIndex]}
          </h2>
        </div>

        {/* Cyber Description */}
        <p style={{
          marginBottom: '3rem',
          animation: 'fadeIn 1.6s ease-out',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '1rem',
          lineHeight: '1.8'
        }}>
          <span style={{ color: '#00f3ff' }}>// BUILDING_THE_FUTURE</span> WITH 
          <span style={{ color: '#9d00ff', fontWeight: 'bold' }}> AI_INTEGRATION</span> AND
          <span style={{ color: '#00ff9d', fontWeight: 'bold' }}> CYBER_TECHNOLOGY</span>.
          <br />
          <span style={{ color: '#8a8ac4' }}>
            SPECIALIZING_IN_AUTONOMOUS_SYSTEMS_AND_SCALABLE_ARCHITECTURES.
          </span>
        </p>

        {/* Cyber Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '1.5rem',
          maxWidth: '600px',
          margin: '0 auto 3rem',
          animation: 'fadeIn 1.8s ease-out'
        }}>
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="cyber-card"
              style={{
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                border: `1px solid ${stat.color}30`
              }}
            >
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '10px',
                background: `linear-gradient(135deg, ${stat.color}, ${stat.color}80)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                boxShadow: `0 0 20px ${stat.color}`
              }}>
                {stat.icon}
              </div>
              <div>
                <div style={{ 
                  fontSize: '1.75rem', 
                  fontWeight: 700, 
                  color: stat.color,
                  fontFamily: "'Orbitron', monospace",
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
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          marginBottom: '3rem',
          animation: 'fadeIn 2s ease-out'
        }}>
          <button
            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
            className="cyber-btn cyber-btn-primary"
            style={{ padding: '1rem 2rem' }}
          >
            <Zap size={20} />
            VIEW_PROJECTS
          </button>
          <button
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="cyber-btn cyber-btn-secondary"
            style={{ padding: '1rem 2rem' }}
          >
            INITIATE_CONTACT
          </button>
        </div>

        {/* Social Links */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          animation: 'fadeIn 2.2s ease-out'
        }}>
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '0.75rem 1.5rem',
                background: `linear-gradient(135deg, ${social.color}20, transparent)`,
                border: `1px solid ${social.color}50`,
                borderRadius: '8px',
                color: social.color,
                textDecoration: 'none',
                fontSize: '0.875rem',
                fontWeight: 500,
                fontFamily: "'JetBrains Mono', monospace",
                transition: 'all 0.3s ease',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = `0 10px 30px ${social.color}40`;
                e.currentTarget.style.background = `linear-gradient(135deg, ${social.color}30, transparent)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.background = `linear-gradient(135deg, ${social.color}20, transparent)`;
              }}
            >
              {social.label}
            </a>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div
          onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            cursor: 'pointer',
            animation: 'float 3s ease-in-out infinite'
          }}
        >
          <ChevronDown style={{ 
            color: '#00f3ff', 
            width: '32px', 
            height: '32px',
            filter: 'drop-shadow(0 0 10px #00f3ff)'
          }} />
        </div>
      </div>
    </section>
  );
};

export default CyberHero;