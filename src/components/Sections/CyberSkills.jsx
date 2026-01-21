import { Code2, Server, Database, Cpu, Cloud, Terminal, Brain, Zap, GitBranch, Smartphone, Palette, Shield } from 'lucide-react';

const CyberSkills = () => {
  const skillCategories = [
    {
      title: 'FRONTEND_SYSTEMS',
      skills: [
        { name: 'REACT_JS', level: 85, color: '#00f3ff' },
        { name: 'TYPESCRIPT', level: 80, color: '#007acc' },
        { name: 'HTML/CSS', level: 90, color: '#e34f26' },
        { name: 'TAILWIND', level: 85, color: '#38b2ac' },
      ],
      icon: <Terminal />,
      gradient: 'linear-gradient(135deg, #00f3ff, #007acc)'
    },
    {
      title: 'BACKEND_ARCHITECTURE',
      skills: [
        { name: '.NET_FRAMEWORK', level: 90, color: '#9d00ff' },
        { name: 'C#_PROGRAMMING', level: 88, color: '#239120' },
        { name: 'ASP.NET', level: 85, color: '#512bd4' },
        { name: 'REST_APIS', level: 87, color: '#ff6b35' },
      ],
      icon: <Server />,
      gradient: 'linear-gradient(135deg, #9d00ff, #512bd4)'
    },
    {
      title: 'INFRASTRUCTURE',
      skills: [
        { name: 'AZURE_CLOUD', level: 80, color: '#0089d6' },
        { name: 'DOCKER', level: 75, color: '#2496ed' },
        { name: 'SQL_SERVER', level: 85, color: '#cc2927' },
        { name: 'GIT/GITHUB', level: 90, color: '#f1502f' },
      ],
      icon: <Cloud />,
      gradient: 'linear-gradient(135deg, #0089d6, #2496ed)'
    }
  ];

  const languages = [
    { name: 'URDU', level: 'NATIVE', flag: '🇵🇰', color: '#00f3ff' },
    { name: 'ENGLISH', level: 'FLUENT', flag: '🇺🇸', color: '#9d00ff' },
    { name: 'TURKISH', level: 'INTERMEDIATE', flag: '🇹🇷', color: '#00ff9d' },
  ];

  return (
    <section id="skills" className="section" style={{
      background: 'linear-gradient(135deg, #12121a 0%, #1a1a24 100%)',
      position: 'relative'
    }}>
      {/* Binary Code Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '14px',
        color: 'rgba(0, 243, 255, 0.05)',
        lineHeight: '1.5',
        pointerEvents: 'none',
        overflow: 'hidden',
        padding: '2rem'
      }}>
        {Array.from({ length: 50 }).map((_, i) => (
          <div key={i} style={{ whiteSpace: 'nowrap' }}>
            {Array.from({ length: 40 }).map((_, j) => (
              <span key={j} style={{ marginRight: '20px' }}>
                {Math.random() > 0.5 ? '1' : '0'}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <div style={{ marginBottom: '4rem', animation: 'fadeIn 1s ease-out' }}>
          <h2 className="gradient-text">// TECHNICAL_SKILLSET</h2>
          <p style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            SYSTEM_CAPABILITIES // VERSION_3.0 // OPTIMIZED_FOR_AI_INTEGRATION
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 gap-lg" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {skillCategories.map((category, catIndex) => (
            <div 
              key={catIndex}
              className="cyber-card"
              style={{
                animation: `fadeIn ${1.2 + catIndex * 0.2}s ease-out`,
                border: `1px solid ${category.skills[0].color}30`
              }}
            >
              {/* Category Header */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem',
                marginBottom: '2rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '10px',
                  background: category.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  {category.icon}
                </div>
                <h3 style={{ 
                  fontSize: '1.5rem', 
                  color: category.skills[0].color,
                  fontFamily: "'Orbitron', monospace",
                  flex: 1
                }}>
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="grid grid-cols-1 gap-md">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} style={{ animation: `fadeIn ${1.4 + skillIndex * 0.1}s ease-out` }}>
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.5rem'
                    }}>
                      <span style={{ 
                        fontFamily: "'JetBrains Mono', monospace",
                        color: skill.color,
                        fontSize: '0.95rem'
                      }}>
                        {skill.name}
                      </span>
                      <span style={{ 
                        fontFamily: "'Orbitron', monospace",
                        color: skill.color,
                        fontSize: '0.875rem'
                      }}>
                        {skill.level}%
                      </span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div style={{
                      width: '100%',
                      height: '8px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      borderRadius: '4px',
                      overflow: 'hidden',
                      position: 'relative'
                    }}>
                      <div style={{
                        width: `${skill.level}%`,
                        height: '100%',
                        background: `linear-gradient(90deg, ${skill.color}, ${skill.color}80)`,
                        borderRadius: '4px',
                        transition: 'width 1s ease-out',
                        boxShadow: `0 0 10px ${skill.color}`
                      }} />
                      
                      {/* Glowing effect */}
                      <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: `${skill.level}%`,
                        height: '100%',
                        background: `linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)`,
                        animation: 'shimmer 2s infinite'
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Languages Section */}
        <div style={{ 
          maxWidth: '800px', 
          margin: '4rem auto 0',
          animation: 'fadeIn 2s ease-out'
        }}>
          <h3 style={{ 
            fontSize: '1.75rem', 
            color: '#fff000',
            fontFamily: "'Orbitron', monospace",
            textAlign: 'center',
            marginBottom: '2rem'
          }}>
            // LINGUISTIC_PROTOCOLS
          </h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem'
          }}>
            {languages.map((lang, index) => (
              <div 
                key={index}
                className="cyber-card"
                style={{
                  padding: '1.5rem',
                  textAlign: 'center',
                  border: `1px solid ${lang.color}30`,
                  animation: `fadeIn ${2.2 + index * 0.2}s ease-out`
                }}
              >
                <div style={{ 
                  fontSize: '2.5rem', 
                  marginBottom: '1rem',
                  filter: `drop-shadow(0 0 10px ${lang.color})`
                }}>
                  {lang.flag}
                </div>
                <div style={{ 
                  fontSize: '1.25rem', 
                  fontWeight: 600,
                  color: lang.color,
                  fontFamily: "'Orbitron', monospace",
                  marginBottom: '0.5rem'
                }}>
                  {lang.name}
                </div>
                <div style={{ 
                  color: '#8a8ac4',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.875rem'
                }}>
                  {lang.level}
                </div>
                
                {/* Level Indicator */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '4px',
                  marginTop: '1rem'
                }}>
                  {[1, 2, 3].map((level) => (
                    <div
                      key={level}
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: level <= (lang.level === 'NATIVE' ? 3 : lang.level === 'FLUENT' ? 2 : 1) 
                          ? lang.color 
                          : 'rgba(255, 255, 255, 0.1)',
                        boxShadow: level <= (lang.level === 'NATIVE' ? 3 : lang.level === 'FLUENT' ? 2 : 1) 
                          ? `0 0 10px ${lang.color}` 
                          : 'none'
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CyberSkills;