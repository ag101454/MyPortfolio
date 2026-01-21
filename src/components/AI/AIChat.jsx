import { useState, useEffect, useRef } from 'react';
import { 
  X, Send, Brain, Sparkles, Bot, User, 
  Copy, ThumbsUp, ThumbsDown, RefreshCw 
} from 'lucide-react';

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI assistant. I can tell you about Abdul's skills, projects, and vision. What would you like to know?",
      sender: 'ai',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const aiResponses = {
    greeting: "Hello! I'm your AI assistant for Abdul Ghani's portfolio. I can help you learn about his skills, projects, and vision for AI integration.",
    skills: "Abdul specializes in .NET Framework, React.js, C#, and AI integration. He has 90% mastery in .NET, 85% in React, and is continuously learning AI technologies.",
    projects: "He has worked on several AI-integrated projects including AI-powered CRM systems, autonomous DevOps pipelines, and smart code assistants.",
    contact: "You can contact Abdul via email at abdul.ghani@airuniversity.edu.pk or connect with him on LinkedIn and GitHub.",
    vision: "Abdul aims to revolutionize software development by integrating AI at its core, creating systems that respond and adapt autonomously.",
    education: "He is a 3rd semester BSCS student at Air University, Multan Campus, specializing in Computer Science with a focus on AI integration.",
    default: "I can help you with information about Abdul's skills, projects, education, and vision. Try asking about specific areas!"
  };

  const getAIResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('hello') || input.includes('hi')) {
      return aiResponses.greeting;
    } else if (input.includes('skill') || input.includes('tech')) {
      return aiResponses.skills;
    } else if (input.includes('project') || input.includes('work')) {
      return aiResponses.projects;
    } else if (input.includes('contact') || input.includes('email')) {
      return aiResponses.contact;
    } else if (input.includes('vision') || input.includes('goal')) {
      return aiResponses.vision;
    } else if (input.includes('education') || input.includes('university')) {
      return aiResponses.education;
    } else {
      return aiResponses.default;
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        text: getAIResponse(input),
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: 1,
        text: "Hello! I'm your AI assistant. I can tell you about Abdul's skills, projects, and vision. What would you like to know?",
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  return (
    <>
      {/* AI Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #00f3ff, #b967ff)',
          border: 'none',
          color: 'white',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 32px rgba(0, 243, 255, 0.4)',
          zIndex: 1000,
          transition: 'all 0.3s ease',
          animation: 'pulse 2s ease-in-out infinite'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 243, 255, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 243, 255, 0.4)';
        }}
      >
        <Brain size={28} />
      </button>

      {/* AI Chat Modal */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '100px',
          right: '30px',
          width: '400px',
          maxWidth: '90vw',
          height: '600px',
          maxHeight: '80vh',
          background: 'rgba(20, 21, 36, 0.95)',
          backdropFilter: 'blur(30px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '24px',
          boxShadow: '0 40px 80px rgba(0, 0, 0, 0.6), 0 0 40px rgba(185, 103, 255, 0.3)',
          zIndex: 1001,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          {/* Chat Header */}
          <div style={{
            padding: '1.5rem',
            background: 'linear-gradient(135deg, rgba(0, 243, 255, 0.1), rgba(185, 103, 255, 0.1))',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #00f3ff, #b967ff)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Bot size={20} />
              </div>
              <div>
                <h3 style={{ 
                  fontSize: '1.25rem', 
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, #00f3ff, #b967ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  AI Assistant
                </h3>
                <div style={{ 
                  fontSize: '0.75rem', 
                  color: '#8a8ac4',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Sparkles size={10} />
                  <span>Powered by GPT</span>
                  <div style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#00ffaa',
                    animation: 'pulse 2s ease-in-out infinite'
                  }} />
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                borderRadius: '10px',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.transform = 'rotate(90deg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.transform = 'rotate(0deg)';
              }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Chat Messages */}
          <div style={{
            flex: 1,
            padding: '1.5rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            {messages.map((message) => (
              <div
                key={message.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: message.sender === 'user' ? 'flex-end' : 'flex-start'
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  maxWidth: '85%'
                }}>
                  {message.sender === 'ai' && (
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      background: 'linear-gradient(135deg, #00f3ff, #b967ff)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <Bot size={16} />
                    </div>
                  )}
                  
                  <div style={{
                    background: message.sender === 'user' 
                      ? 'linear-gradient(135deg, #ff2e9c, #ff6b35)' 
                      : 'rgba(255, 255, 255, 0.1)',
                    padding: '12px 16px',
                    borderRadius: message.sender === 'user' 
                      ? '18px 18px 4px 18px' 
                      : '18px 18px 18px 4px',
                    color: 'white',
                    fontSize: '0.95rem',
                    lineHeight: 1.5,
                    position: 'relative'
                  }}>
                    {message.text}
                    
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginTop: '4px'
                    }}>
                      <span style={{
                        fontSize: '0.75rem',
                        color: message.sender === 'user' ? 'rgba(255, 255, 255, 0.7)' : '#8a8ac4'
                      }}>
                        {message.timestamp}
                      </span>
                      
                      {message.sender === 'ai' && (
                        <button
                          onClick={() => copyToClipboard(message.text)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#8a8ac4',
                            cursor: 'pointer',
                            padding: '2px'
                          }}
                          title="Copy to clipboard"
                        >
                          <Copy size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                  
                  {message.sender === 'user' && (
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <User size={16} />
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 16px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '18px 18px 18px 4px',
                alignSelf: 'flex-start',
                maxWidth: '200px'
              }}>
                <div style={{
                  display: 'flex',
                  gap: '4px'
                }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#00f3ff',
                    animation: 'pulse 1.5s ease-in-out infinite'
                  }} />
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#b967ff',
                    animation: 'pulse 1.5s ease-in-out infinite',
                    animationDelay: '0.2s'
                  }} />
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#ff2e9c',
                    animation: 'pulse 1.5s ease-in-out infinite',
                    animationDelay: '0.4s'
                  }} />
                </div>
                <span style={{ color: '#8a8ac4', fontSize: '0.875rem' }}>
                  AI is thinking...
                </span>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div style={{
            padding: '1.5rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'rgba(10, 11, 20, 0.8)'
          }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about skills, projects, or vision..."
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '0.95rem',
                  resize: 'none',
                  minHeight: '48px',
                  maxHeight: '120px',
                  fontFamily: 'inherit'
                }}
              />
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  style={{
                    width: '48px',
                    height: '48px',
                    background: input.trim() 
                      ? 'linear-gradient(135deg, #00f3ff, #b967ff)' 
                      : 'rgba(255, 255, 255, 0.1)',
                    border: 'none',
                    borderRadius: '12px',
                    color: 'white',
                    cursor: input.trim() ? 'pointer' : 'not-allowed',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (input.trim()) {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (input.trim()) {
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                >
                  <Send size={20} />
                </button>
                
                <button
                  onClick={resetChat}
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    color: '#8a8ac4',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.color = '#8a8ac4';
                  }}
                >
                  <RefreshCw size={18} />
                </button>
              </div>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '12px',
              marginTop: '12px',
              flexWrap: 'wrap'
            }}>
              {['Skills', 'Projects', 'Contact', 'Vision'].map((quick) => (
                <button
                  key={quick}
                  onClick={() => {
                    setInput(`Tell me about ${quick.toLowerCase()}`);
                    setTimeout(() => handleSend(), 100);
                  }}
                  style={{
                    padding: '6px 12px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '20px',
                    color: '#8a8ac4',
                    fontSize: '0.875rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.color = '#8a8ac4';
                  }}
                >
                  {quick}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChat;