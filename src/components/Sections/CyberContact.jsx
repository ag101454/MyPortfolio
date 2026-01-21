import { useState } from 'react';
import { Send, Mail, MapPin, Phone, Globe, Terminal, Cpu, Shield, Zap } from 'lucide-react';

const CyberContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Mail />,
      label: 'EMAIL_PROTOCOL',
      value: 'abdulghani4920@gmail.com',
      color: '#00f3ff',
      action: 'mailto:abdulghani4920@gmail'
    },
    {
      icon: <Phone />,
      label: 'COMM_LINK',
      value: '+92 340 714 6871',
      color: '#9d00ff',
      action: 'tel:+923407146871'
    },
    {
      icon: <MapPin />,
      label: 'LOCATION_DATA',
      value: '698/2B Samnabad Writers Colony Multan , Pakistan',
      color: '#00ff9d',
      action: 'https://maps.app.goo.gl/a9oegHYswaVPp6FU7?g_st=aw'
    },
    {
      icon: <Globe />,
      label: 'NETWORK_STATUS',
      value: 'AVAILABLE_FOR_CONNECTIONS',
      color: '#fff000',
      action: null
    }
  ];

  const socialLinks = [
    { platform: 'GITHUB', icon: <Terminal />, url: 'https://github.com/ag101454?tab=overview&from=2025-12-01&to=2025-12-31', color: '#ffffff' },
    { platform: 'LINKEDIN', icon: <Cpu />, url: 'https://www.linkedin.com/in/abdul-ghani-687b0a376?utm_source=share_via&utm_content=profile&utm_medium=member_android', color: '#0A66C2' },
    { platform: 'FIVERR', icon: <Shield />, url: 'https://www.fiverr.com/s/Q7ER7x1', color: '#F48024' },
    { platform: 'TWITTER', icon: <Zap />, url: 'https://x.com/AbdulGh1637253', color: '#1DA1F2' }
  ];

  return (
    <section id="contact" className="section" style={{
      background: 'linear-gradient(135deg, #12121a 0%, #0a0a12 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Connection Lines */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.1,
        pointerEvents: 'none'
      }}>
        <svg width="100%" height="100%">
          <defs>
            <linearGradient id="gradient-contact" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f3ff" stopOpacity="0" />
              <stop offset="50%" stopColor="#00f3ff" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#00f3ff" stopOpacity="0" />
            </linearGradient>
            <pattern id="grid-contact" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(0, 243, 255, 0.1)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-contact)" />
        </svg>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <div style={{ marginBottom: '4rem', animation: 'fadeIn 1s ease-out' }}>
          <h2 className="gradient-text">// INITIATE_CONNECTION</h2>
          <p style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            ENCRYPTED_COMMUNICATION_CHANNEL_ACTIVE // SECURE_CONNECTION_ESTABLISHED
          </p>
        </div>

        <div className="grid grid-cols-1 gap-lg" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Contact Form */}
          <div 
            className="cyber-card"
            style={{ 
              animation: 'fadeIn 1.2s ease-out',
              border: '1px solid rgba(0, 243, 255, 0.3)'
            }}
          >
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
                background: 'linear-gradient(135deg, #00f3ff, #9d00ff)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <Send size={24} />
              </div>
              <h3 style={{ 
                fontSize: '1.5rem', 
                color: '#00f3ff',
                fontFamily: "'Orbitron', monospace",
                flex: 1
              }}>
                // TRANSMISSION_PROTOCOL
              </h3>
            </div>

            {isSubmitted ? (
              <div style={{
                padding: '3rem 2rem',
                textAlign: 'center',
                animation: 'fadeIn 0.5s ease-out'
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #00ff9d, #00f3ff)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 2rem',
                  animation: 'pulse 2s ease-in-out infinite'
                }}>
                  <Send size={32} color="white" />
                </div>
                <h4 style={{ 
                  fontSize: '1.75rem', 
                  color: '#00ff9d',
                  fontFamily: "'Orbitron', monospace",
                  marginBottom: '1rem'
                }}>
                  TRANSMISSION_SUCCESSFUL
                </h4>
                <p style={{ 
                  color: '#b0b0ff',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '1rem'
                }}>
                  MESSAGE_ENCRYPTED_AND_TRANSMITTED.<br />
                  AWAITING_RESPONSE_PROTOCOL.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ animation: 'fadeIn 1.4s ease-out' }}>
                <div className="grid grid-cols-2 gap-md" style={{ marginBottom: '1.5rem' }}>
                  <div>
                    <label style={{
                      display: 'block',
                      color: '#8a8ac4',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.875rem',
                      marginBottom: '0.5rem'
                    }}>
                      IDENTIFICATION_CODE
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '1rem',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(0, 243, 255, 0.3)',
                        borderRadius: '8px',
                        color: '#ffffff',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '0.95rem',
                        transition: 'all 0.3s ease'
                      }}
                      onFocus={(e) => {
                        e.target.style.background = 'rgba(0, 243, 255, 0.1)';
                        e.target.style.boxShadow = '0 0 20px rgba(0, 243, 255, 0.2)';
                      }}
                      onBlur={(e) => {
                        e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{
                      display: 'block',
                      color: '#8a8ac4',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.875rem',
                      marginBottom: '0.5rem'
                    }}>
                      EMAIL_PROTOCOL
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '1rem',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(0, 243, 255, 0.3)',
                        borderRadius: '8px',
                        color: '#ffffff',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '0.95rem',
                        transition: 'all 0.3s ease'
                      }}
                      onFocus={(e) => {
                        e.target.style.background = 'rgba(0, 243, 255, 0.1)';
                        e.target.style.boxShadow = '0 0 20px rgba(0, 243, 255, 0.2)';
                      }}
                      onBlur={(e) => {
                        e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    color: '#8a8ac4',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.875rem',
                    marginBottom: '0.5rem'
                  }}>
                    TRANSMISSION_SUBJECT
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(0, 243, 255, 0.3)',
                      borderRadius: '8px',
                      color: '#ffffff',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.95rem',
                      transition: 'all 0.3s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.background = 'rgba(0, 243, 255, 0.1)';
                      e.target.style.boxShadow = '0 0 20px rgba(0, 243, 255, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <label style={{
                    display: 'block',
                    color: '#8a8ac4',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.875rem',
                    marginBottom: '0.5rem'
                  }}>
                    MESSAGE_CONTENT
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(0, 243, 255, 0.3)',
                      borderRadius: '8px',
                      color: '#ffffff',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.95rem',
                      resize: 'vertical',
                      transition: 'all 0.3s ease',
                      minHeight: '150px'
                    }}
                    onFocus={(e) => {
                      e.target.style.background = 'rgba(0, 243, 255, 0.1)';
                      e.target.style.boxShadow = '0 0 20px rgba(0, 243, 255, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cyber-btn cyber-btn-primary"
                  style={{
                    width: '100%',
                    padding: '1rem',
                    fontSize: '1rem',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  {isSubmitting ? (
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      width: '100%',
                      justifyContent: 'center'
                    }}>
                      <div style={{
                        width: '20px',
                        height: '20px',
                        border: '2px solid transparent',
                        borderTopColor: 'white',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                      }} />
                      ENCRYPTING_TRANSMISSION...
                    </div>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                      <Send size={20} />
                      INITIATE_TRANSMISSION
                    </div>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div 
            className="cyber-card"
            style={{ 
              animation: 'fadeIn 1.6s ease-out',
              border: '1px solid rgba(157, 0, 255, 0.3)'
            }}
          >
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
                background: 'linear-gradient(135deg, #9d00ff, #ff00ff)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <Terminal size={24} />
              </div>
              <h3 style={{ 
                fontSize: '1.5rem', 
                color: '#9d00ff',
                fontFamily: "'Orbitron', monospace",
                flex: 1
              }}>
                // CONTACT_CHANNELS
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-md" style={{ marginBottom: '3rem' }}>
              {contactInfo.map((info, index) => (
                <div 
                  key={index}
                  onClick={() => info.action && window.open(info.action, '_blank')}
                  style={{
                    padding: '1.5rem',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: `1px solid ${info.color}30`,
                    borderRadius: '12px',
                    cursor: info.action ? 'pointer' : 'default',
                    transition: 'all 0.3s ease',
                    animation: `fadeIn ${1.8 + index * 0.1}s ease-out`
                  }}
                  onMouseEnter={(e) => {
                    if (info.action) {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.borderColor = info.color;
                      e.currentTarget.style.boxShadow = `0 10px 30px ${info.color}30`;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (info.action) {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = `${info.color}30`;
                      e.currentTarget.style.boxShadow = 'none';
                    }
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '1rem'
                  }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      background: `linear-gradient(135deg, ${info.color}20, transparent)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: info.color
                    }}>
                      {info.icon}
                    </div>
                    <div style={{
                      color: info.color,
                      fontSize: '0.875rem',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 600
                    }}>
                      {info.label}
                    </div>
                  </div>
                  <div style={{
                    color: '#b0b0ff',
                    fontSize: '0.95rem',
                    fontFamily: "'JetBrains Mono', monospace",
                    lineHeight: '1.6'
                  }}>
                    {info.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 style={{ 
                fontSize: '1.25rem', 
                color: '#00ff9d',
                fontFamily: "'Orbitron', monospace",
                marginBottom: '1.5rem',
                textAlign: 'center'
              }}>
                // NETWORK_PRESENCE
              </h4>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '1rem'
              }}>
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '1rem',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: `1px solid ${social.color}30`,
                      borderRadius: '10px',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      animation: `fadeIn ${2.2 + index * 0.1}s ease-out`,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.75rem'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.background = `linear-gradient(135deg, ${social.color}20, transparent)`;
                      e.currentTarget.style.borderColor = social.color;
                      e.currentTarget.style.boxShadow = `0 10px 30px ${social.color}30`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                      e.currentTarget.style.borderColor = `${social.color}30`;
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{ color: social.color }}>
                      {social.icon}
                    </div>
                    <div style={{
                      color: social.color,
                      fontSize: '0.75rem',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 600,
                      textAlign: 'center'
                    }}>
                      {social.platform}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Encryption Status */}
        <div style={{
          marginTop: '4rem',
          padding: '2rem',
          background: 'rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(0, 255, 157, 0.3)',
          borderRadius: '12px',
          animation: 'fadeIn 2.4s ease-out'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            color: '#00ff9d',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.95rem'
          }}>
            <div style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: '#00ff9d',
              boxShadow: '0 0 10px #00ff9d',
              animation: 'pulse 2s ease-in-out infinite'
            }} />
            ALL_COMMUNICATIONS_ENCRYPTED_WITH_AES-256_ENCRYPTION
          </div>
        </div>
      </div>
    </section>
  );
};

export default CyberContact;