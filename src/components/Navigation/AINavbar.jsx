import { useState, useEffect } from 'react';
import { 
  Menu, X, Home, User, Code2, Rocket, Mail, 
  Brain, Sparkles, Zap, Terminal, Cpu 
} from 'lucide-react';

const AINavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: <Home size={20} /> },
    { id: 'about', label: 'About', icon: <User size={20} /> },
    { id: 'skills', label: 'Skills', icon: <Code2 size={20} /> },
    { id: 'projects', label: 'Projects', icon: <Rocket size={20} /> },
    { id: 'contact', label: 'Contact', icon: <Mail size={20} /> },
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      {/* Animated Background Elements */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '80px',
        zIndex: 40,
        pointerEvents: 'none'
      }}>
        {/* Floating AI Elements */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              fontSize: '24px',
              animation: `float ${6 + i}s ease-in-out infinite`,
              animationDelay: `${i}s`,
              opacity: 0.1
            }}
          >
            {i % 3 === 0 ? '🤖' : i % 3 === 1 ? '🧠' : '⚡'}
          </div>
        ))}
      </div>

      {/* Main Navbar */}
      <nav style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 50,
        width: '90%',
        maxWidth: '1200px',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
      }}>
        {/* Glass Container */}
        <div style={{
          background: isScrolled 
            ? 'rgba(20, 21, 36, 0.85)' 
            : 'rgba(20, 21, 36, 0.5)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          padding: '0.75rem 1.5rem',
          boxShadow: isScrolled 
            ? '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 30px rgba(185, 103, 255, 0.2)' 
            : '0 10px 40px rgba(0, 0, 0, 0.3)',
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
                width: '45px',
                height: '45px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #00f3ff, #b967ff)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                animation: 'glow 3s ease-in-out infinite',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  inset: '1px',
                  background: 'rgba(20, 21, 36, 0.9)',
                  borderRadius: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Brain size={24} style={{ color: '#00f3ff' }} />
                </div>
              </div>
              
              <div>
                <div style={{
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #00f3ff, #b967ff, #ff2e9c)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontFamily: "'Space Grotesk', sans-serif"
                }}>
                  Abdul Ghani
                </div>
                <div style={{
                  fontSize: '0.75rem',
                  color: '#b0b0ff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontFamily: "'JetBrains Mono', monospace"
                }}>
                  <Sparkles size={10} />
                  <span>AI Integration Specialist</span>
                  <Sparkles size={10} />
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div style={{
              display: 'none',
              alignItems: 'center',
              gap: '2px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '16px',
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
                    padding: '10px 20px',
                    background: activeSection === item.id 
                      ? 'linear-gradient(135deg, rgba(0, 243, 255, 0.2), rgba(185, 103, 255, 0.2))' 
                      : 'transparent',
                    border: 'none',
                    borderRadius: '12px',
                    color: activeSection === item.id ? '#00f3ff' : '#8a8ac4',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontFamily: "'Space Grotesk', sans-serif"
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
            <div style={{
              display: 'none',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <button
                onClick={() => document.getElementById('ai-chat').style.display = 'flex'}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 24px',
                  background: 'linear-gradient(135deg, #ff2e9c, #ff6b35)',
                  border: 'none',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 20px rgba(255, 46, 156, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 30px rgba(255, 46, 156, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(255, 46, 156, 0.3)';
                }}
              >
                <Terminal size={18} />
                Chat with AI
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '12px',
                color: 'white',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 243, 255, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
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
            background: 'rgba(20, 21, 36, 0.95)',
            backdropFilter: 'blur(30px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '1.5rem',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
            animation: 'slideIn 0.3s ease-out'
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
                    padding: '1rem 1.5rem',
                    background: activeSection === item.id 
                      ? 'linear-gradient(135deg, rgba(0, 243, 255, 0.2), rgba(185, 103, 255, 0.2))' 
                      : 'transparent',
                    border: 'none',
                    borderRadius: '12px',
                    color: activeSection === item.id ? '#00f3ff' : '#ffffff',
                    fontSize: '1rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
              
              <button
                onClick={() => {
                  document.getElementById('ai-chat').style.display = 'flex';
                  setIsMenuOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  padding: '1rem',
                  marginTop: '1rem',
                  background: 'linear-gradient(135deg, #ff2e9c, #ff6b35)',
                  border: 'none',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '1rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                <Terminal size={20} />
                Chat with AI
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* AI Status Indicator */}
      <div style={{
        position: 'fixed',
        top: '30px',
        right: '30px',
        zIndex: 45,
        display: 'none'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 16px',
          background: 'rgba(20, 21, 36, 0.7)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(0, 243, 255, 0.3)',
          borderRadius: '20px',
          animation: 'glow 3s ease-in-out infinite'
        }}>
          <div style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#00ffaa',
            animation: 'pulse 2s ease-in-out infinite'
          }} />
          <span style={{
            fontSize: '0.875rem',
            color: '#00f3ff',
            fontFamily: "'JetBrains Mono', monospace"
          }}>
            AI Active
          </span>
        </div>
      </div>
    </>
  );
};

export default AINavbar;