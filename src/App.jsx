import CyberNavbar from './components/Navigation/CyberNavbar';
import CyberHero from './components/Sections/CyberHero';
import CyberAbout from './components/Sections/CyberAbout';
import CyberSkills from './components/Sections/CyberSkills';
import CyberProjects from './components/Sections/CyberProjects';
import CyberContact from './components/Sections/CyberContact';
import CyberFooter from './components/Footer/CyberFooter';
import './styles/cyber-theme.css';

function App() {
  return (
    <div className="App">
      {/* Global Scanline Effect */}
      <div className="scanline"></div>
      
      {/* Matrix Rain Background */}
      <div className="matrix-rain"></div>
      
      <CyberNavbar />
      <CyberHero />
      <CyberAbout />
      <CyberSkills />
      <CyberProjects />
      <CyberContact />
      <CyberFooter />
      
      {/* Add CSS animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes spin {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }
        
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}

export default App;