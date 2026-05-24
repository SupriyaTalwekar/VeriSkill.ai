import React from 'react';
import { AppProvider, useApp } from './components/ThemeContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { CareerMentor } from './pages/CareerMentor';
import { ResumeAnalyzer } from './pages/ResumeAnalyzer';
import { SkillVerification } from './pages/SkillVerification';
import { RoadmapGenerator } from './pages/RoadmapGenerator';
import { CertificateVerifier } from './pages/CertificateVerifier';
import { RecruiterPortal } from './pages/RecruiterPortal';
import { Explorer } from './pages/Explorer';

const MainLayout: React.FC = () => {
  const { activeTab } = useApp();

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'landing':
        return <LandingPage />;
      case 'dashboard':
        return <Dashboard />;
      case 'mentor':
        return <CareerMentor />;
      case 'resume':
        return <ResumeAnalyzer />;
      case 'skills':
        return <SkillVerification />;
      case 'roadmap':
        return <RoadmapGenerator />;
      case 'cert-verify':
        return <CertificateVerifier />;
      case 'recruiter':
        return <RecruiterPortal />;
      case 'explorer':
        return <Explorer />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="flex min-h-screen transition-colors duration-300">
      {/* Navigation Sidebar */}
      <Sidebar />

      {/* Main Panel grid container */}
      <div className="flex-1 flex flex-col min-h-screen lg:pl-64 transition-all duration-300">
        <Header />
        
        <main className="flex-1 overflow-y-auto">
          {renderActiveTab()}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
