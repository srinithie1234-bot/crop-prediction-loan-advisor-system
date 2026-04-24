import { useState, useEffect } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/Dashboard';
import CropPredictionPage from './pages/CropPredictionPage';
import LoanPredictionPage from './pages/LoanPredictionPage';
import LandAnalysisPage from './pages/LandAnalysisPage';
import AboutPage from './pages/AboutPage';
import Navigation from './components/Navigation';
import { Loader } from 'lucide-react';

function AppContent() {
  const { user, profile, loading } = useAuth();
  const [selectedLevel, setSelectedLevel] = useState<'beginner' | 'intermediate' | 'experienced'>('beginner');
  const [authMode, setAuthMode] = useState<'landing' | 'login' | 'signup'>('landing');
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    if (user && profile) {
      setAuthMode('login');
    }
  }, [user, profile]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-green-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    if (authMode === 'landing') {
      return (
        <LandingPage
          onLevelSelect={(level) => {
            setSelectedLevel(level);
            setAuthMode('signup');
          }}
        />
      );
    }

    if (authMode === 'signup') {
      return (
        <SignupPage
          onSwitchToLogin={() => setAuthMode('login')}
          selectedLevel={selectedLevel}
        />
      );
    }

    return <LoginPage onSwitchToSignup={() => setAuthMode('signup')} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />

      <main>
        {currentPage === 'home' && <Dashboard onNavigate={setCurrentPage} />}
        {currentPage === 'crop' && <CropPredictionPage />}
        {currentPage === 'loan' && <LoanPredictionPage />}
        {currentPage === 'land' && <LandAnalysisPage />}
        {currentPage === 'about' && <AboutPage />}
      </main>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
