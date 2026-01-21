import { useState, useEffect } from 'react';
import { Menu, X, Terminal, UserCog, Code2, Briefcase, Mail, ChevronRight } from 'lucide-react';

const CyberNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: '// HOME', icon: <Terminal size={18} />, color: '#00f3ff' },
    { id: 'about', label: '// ABOUT', icon: <UserCog size={18} />, color: '#9d00ff' },
    { id: 'skills', label: '// SKILLS', icon: <Code2 size={18} />, color: '#ff00ff' },
    { id: 'projects', label: '// PROJECTS', icon: <Briefcase size={18} />, color: '#00ff9d' },
    { id: 'contact', label: '// CONTACT', icon: <Mail size={18} />, color: '#fff000' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = navItems.map(item => item.id);
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav style={{
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 1000,
      width: '90%',
      maxWidth: '1200px',
      transition: 'all 0.4s ease'
    }}>
      {/* Glass Container */}
      <div style={{
        background: isScrolled ? 'rgba(18, 18, 26, 0.9)' : 'rgba(18, 18, 26, 0.6)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(0, 243, 255, 0.2)',
        borderRadius: '12px',
        padding: '0.75rem 1.5rem',
        boxShadow: isScrolled ? '0 20px 60px rgba(0, 0, 0, 0.6), 0 0 30px rgba(0, 243, 255, 0.2)' : '0 10px 40px rgba(0, 0, 0, 0.3)',
        transition: 'all 0.4s ease'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          {/* Logo */}
          <div 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer'
            }}
            onClick={() => scrollToSection('home')}
          >
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #00f3ff, #9d00ff)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                inset: '1px',
                background: 'rgba(18, 18, 26, 0.9)',
                borderRadius: '7px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Terminal size={20} style={{ color: '#00f3ff' }} />
              </div>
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
                SYSTEM_ACTIVE
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div style={{
            display: 'none',
            alignItems: 'center',
            gap: '4px',
            background: 'rgba(0, 0, 0, 0.3)',
            borderRadius: '10px',
            padding: '4px'
          }}>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '0.75rem 1.25rem',
                  background: activeSection === item.id 
                    ? `linear-gradient(135deg, ${item.color}20, ${item.color}10)` 
                    : 'transparent',
                  border: 'none',
                  borderRadius: '8px',
                  color: activeSection === item.id ? item.color : '#8a8ac4',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: '0.5px'
                }}
                onMouseEnter={(e) => {
                  if (activeSection !== item.id) {
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeSection !== item.id) {
                    e.currentTarget.style.color = '#8a8ac4';
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <button
            onClick={() => scrollToSection('contact')}
            className="cyber-btn cyber-btn-primary"
            style={{
              display: 'none',
              padding: '0.75rem 1.5rem',
              fontSize: '0.875rem'
            }}
          >
            INITIATE_CONNECTION
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              background: 'rgba(0, 243, 255, 0.1)',
              border: '1px solid rgba(0, 243, 255, 0.3)',
              borderRadius: '8px',
              color: '#00f3ff',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(0, 243, 255, 0.2)';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 243, 255, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(0, 243, 255, 0.1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          marginTop: '12px',
          background: 'rgba(18, 18, 26, 0.95)',
          backdropFilter: 'blur(30px)',
          border: '1px solid rgba(0, 243, 255, 0.3)',
          borderRadius: '12px',
          padding: '1rem',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6)',
          animation: 'fadeIn 0.3s ease-out'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '1rem 1.25rem',
                  background: activeSection === item.id 
                    ? `linear-gradient(135deg, ${item.color}20, ${item.color}10)` 
                    : 'transparent',
                  border: 'none',
                  borderRadius: '8px',
                  color: activeSection === item.id ? item.color : '#ffffff',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontFamily: "'JetBrains Mono', monospace"
                }}
              >
                {item.icon}
                {item.label}
                <ChevronRight size={16} style={{ marginLeft: 'auto', opacity: 0.7 }} />
              </button>
            ))}
            
            <button
              onClick={() => scrollToSection('contact')}
              className="cyber-btn cyber-btn-primary"
              style={{ marginTop: '1rem', padding: '1rem' }}
            >
              CONNECT_NOW
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default CyberNavbar;