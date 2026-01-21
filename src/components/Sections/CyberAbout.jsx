import { Terminal, Cpu, Brain, Zap, Rocket, GraduationCap, MapPin, Calendar } from 'lucide-react';

const CyberAbout = () => {
  const timeline = [
    {
      year: '2026 - PRESENT',
      title: '.NET FRAMEWORK DEVELOPER',
      description: 'Developing .net framework systems and MVC sites.',
      icon: <Brain />,
      color: '#00f3ff'
    },
    {
      year: '2025 - 2026',
      title: 'FULL_STACK_DEVELOPER',
      description: 'Building enterprise applications with .NET and React',
      icon: <Cpu />,
      color: '#9d00ff'
    },
    {
      year: '2024 - 2025',
      title: 'SOFTWARE_ENGINEER',
      description: 'Working on scalable cloud architectures and microservices',
      icon: <Terminal />,
      color: '#ff00ff'
    },
    {
      year: '2024 - 2025',
      title: 'STUDENT_DEVELOPER',
      description: 'Learning advanced programming concepts and AI fundamentals',
      icon: <GraduationCap />,
      color: '#00ff9d'
    }
  ];

  return (
    <section id="about" className="section" style={{
      background: 'linear-gradient(135deg, #0a0a12 0%, #1a1a24 100%)',
      position: 'relative'
    }}>
      {/* Diagonal Lines */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, #00f3ff, transparent)',
        opacity: 0.3
      }} />
      
      <div className="container">
        {/* Section Header */}
        <div style={{ marginBottom: '4rem', animation: 'fadeIn 1s ease-out' }}>
          <h2 className="gradient-text">// ABOUT_SYSTEM</h2>
          <p style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            CYBER_PROFILE // VERSION_2.0 // LAST_UPDATED: 2024
          </p>
        </div>

        <div className="grid grid-cols-1 gap-lg" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          {/* Mission Statement */}
          <div 
            className="cyber-card"
            style={{ 
              animation: 'fadeIn 1.2s ease-out',
              border: '1px solid rgba(0, 243, 255, 0.3)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #00f3ff, #9d00ff)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <Rocket size={24} />
              </div>
              <h3 style={{ 
                fontSize: '1.5rem', 
                color: '#00f3ff',
                fontFamily: "'Orbitron', monospace"
              }}>
                SYSTEM_MISSION
              </h3>
            </div>
            
            <div style={{ fontFamily: "'JetBrains Mono', monospace", lineHeight: '1.8' }}>
              <p style={{ color: '#b0b0ff', marginBottom: '1rem', textAlign: 'left' }}>
                <span style={{ color: '#00f3ff' }}>// MISSION_STATEMENT</span>
              </p>
              <p style={{ color: '#ffffff', marginBottom: '1.5rem', textAlign: 'left' }}>
                "TO_REVOLUTIONIZE_SOFTWARE_DEVELOPMENT_THROUGH_AI_INTEGRATION,
                CREATING_AUTONOMOUS_SYSTEMS_THAT_ADAPT_AND_EVOLVE_WITHOUT_HUMAN_INTERVENTION."
              </p>
              
              <div style={{ 
                background: 'rgba(0, 243, 255, 0.05)', 
                padding: '1rem', 
                borderRadius: '8px',
                borderLeft: '3px solid #00f3ff'
              }}>
                <p style={{ color: '#8a8ac4', textAlign: 'left', fontSize: '0.95rem' }}>
                  <span style={{ color: '#00ff9d' }}>SPECIALIZATION:</span> AI-POWERED_ENTERPRISE_SOLUTIONS,
                  .NET FRAMEWORK, AUTONOMOUS_SYSTEM_ARCHITECTURE
                </p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div style={{ animation: 'fadeIn 1.4s ease-out' }}>
            <h3 style={{ 
              fontSize: '1.5rem', 
              color: '#9d00ff',
              fontFamily: "'Orbitron', monospace",
              marginBottom: '2rem',
              textAlign: 'center'
            }}>
              // DEVELOPMENT_TIMELINE
            </h3>
            
            <div className="grid grid-cols-1 gap-md">
              {timeline.map((item, index) => (
                <div 
                  key={index}
                  className="cyber-card"
                  style={{
                    border: `1px solid ${item.color}30`,
                    animation: `fadeIn ${1.6 + index * 0.2}s ease-out`
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      background: `linear-gradient(135deg, ${item.color}, ${item.color}80)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white'
                    }}>
                      {item.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '0.5rem'
                      }}>
                        <h4 style={{ 
                          fontSize: '1.125rem', 
                          color: item.color,
                          fontFamily: "'Orbitron', monospace"
                        }}>
                          {item.title}
                        </h4>
                        <span style={{ 
                          fontSize: '0.875rem', 
                          color: '#8a8ac4',
                          fontFamily: "'JetBrains Mono', monospace"
                        }}>
                          {item.year}
                        </span>
                      </div>
                      <p style={{ 
                        color: '#b0b0ff', 
                        fontSize: '0.95rem',
                        textAlign: 'left'
                      }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Card */}
          <div 
            className="cyber-card"
            style={{ 
              animation: 'fadeIn 2s ease-out',
              border: '1px solid rgba(0, 255, 157, 0.3)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #00ff9d, #00f3ff)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <GraduationCap size={24} />
              </div>
              <h3 style={{ 
                fontSize: '1.5rem', 
                color: '#00ff9d',
                fontFamily: "'Orbitron', monospace"
              }}>
                // EDUCATION_SYSTEM
              </h3>
            </div>
            
            <div style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              <div style={{ 
                background: 'rgba(0, 255, 157, 0.05)', 
                padding: '1.5rem', 
                borderRadius: '10px',
                border: '1px solid rgba(0, 255, 157, 0.1)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    background: 'rgba(0, 255, 157, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Calendar size={20} style={{ color: '#00ff9d' }} />
                  </div>
                  <div>
                    <div style={{ color: '#ffffff', fontSize: '1.125rem', fontWeight: 600 }}>
                      3RD_SEMESTER_BSCS
                    </div>
                    <div style={{ color: '#8a8ac4', fontSize: '0.875rem' }}>
                      CURRENT_STATUS: ACTIVE
                    </div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    background: 'rgba(0, 243, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <MapPin size={20} style={{ color: '#00f3ff' }} />
                  </div>
                  <div>
                    <div style={{ color: '#ffffff', fontSize: '1.125rem', fontWeight: 600 }}>
                      AIR_UNIVERSITY
                    </div>
                    <div style={{ color: '#8a8ac4', fontSize: '0.875rem' }}>
                      MULTAN_CAMPUS // COMPUTER_SCIENCE
                    </div>
                  </div>
                </div>
                
                <div style={{ 
                  marginTop: '1.5rem',
                  padding: '1rem',
                  background: 'rgba(0, 0, 0, 0.3)',
                  borderRadius: '8px',
                  borderLeft: '3px solid #9d00ff'
                }}>
                  <p style={{ color: '#b0b0ff', fontSize: '0.95rem', textAlign: 'left' }}>
                    <span style={{ color: '#9d00ff' }}>SPECIALIZATION:</span> ARTIFICIAL_INTELLIGENCE,
                    .NET FRAMEWORK, REACT DEVELOPEMENT , AUTONOMOUS_SYSTEMS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CyberAbout;