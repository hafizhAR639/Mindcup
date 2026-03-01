import React, { useState, useEffect } from 'react';
import TopicSelection from './components/TopicSelection.jsx';
import PsychologistCard from './components/PsychologistCard.jsx';
import CafeSelection from './components/CafeSelection.jsx';
import Checkout from './components/Checkout.jsx';
import AboutUs from './components/AboutUs.jsx';
import WhyTrustUs from './components/WhyTrustUs.jsx';
import FAQ from './components/FAQ.jsx';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import { useAuth } from './context/AuthContext.jsx';
import { getApiConfig } from './config/api.js';
import './styles/App.css';

export default function App() {
  const { user, logout, isAuthenticated } = useAuth();
  const [currentPath, setCurrentPath] = useState(window.location.pathname || '/');
  const [step, setStep] = useState(1);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedPsychologist, setSelectedPsychologist] = useState(null);
  const [selectedCafe, setSelectedCafe] = useState(null);
  const [psychologists, setPsychologists] = useState([]);
  const [cafes, setCafes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [antigravityMode, setAntigravityMode] = useState(false);

  const apiConfig = getApiConfig();
  const API_URL = apiConfig.API_URL;

  // Fetch psychologists on component mount
  useEffect(() => {
    fetchPsychologists();
    fetchCafes();
  }, []);

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (path) => {
    if (path === currentPath) return;
    window.history.pushState({}, '', path);
    setCurrentPath(path);
  };

  const fetchPsychologists = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/psychologists`);
      const data = await response.json();
      setPsychologists(data.data);
    } catch (error) {
      console.error('Error fetching psychologists:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCafes = async () => {
    try {
      const response = await fetch(`${API_URL}/cafes`);
      const data = await response.json();
      setCafes(data.data);
    } catch (error) {
      console.error('Error fetching cafes:', error);
    }
  };

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    setStep(2);
  };

  const handlePsychologistSelect = (psychologist) => {
    setSelectedPsychologist(psychologist);
    setStep(3);
  };

  const handleCafeSelect = (cafe) => {
    setSelectedCafe(cafe);
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setSelectedTopic(null);
    setSelectedPsychologist(null);
    setSelectedCafe(null);
  };

  const toggleAntigravity = () => {
    setAntigravityMode(!antigravityMode);
  };

  const renderHomePage = () => (
    <>
      <div className="disclaimer-banner">
        <p>
          <strong>MindCup focuses on wellness conversations, not clinical therapy.</strong>
          {' '}
          We connect you with student and junior psychologists for affordable support with everyday challenges.
          {' '}
          For clinical conditions, crisis situations, or medication needs, please consult licensed clinical professionals.
        </p>
      </div>

      <main className="app-main">
        <div className="mental-health-status">
          <div className="status-indicator"></div>
          <span>Step {step} of 4</span>
        </div>

        {step === 1 && (
          <TopicSelection
            onSelectTopic={handleTopicSelect}
            psychologists={psychologists}
          />
        )}

        {step === 2 && (
          <PsychologistCard
            topic={selectedTopic}
            psychologists={psychologists}
            onSelectPsychologist={handlePsychologistSelect}
            onPrevious={() => setStep(1)}
          />
        )}

        {step === 3 && (
          <CafeSelection
            cafes={cafes}
            onSelectCafe={handleCafeSelect}
            onPrevious={() => setStep(2)}
          />
        )}

        {step === 4 && (
          <Checkout
            psychologist={selectedPsychologist}
            cafe={selectedCafe}
            onPrevious={() => setStep(3)}
            onReset={handleReset}
            apiUrl={API_URL}
          />
        )}
      </main>
    </>
  );

  const renderCurrentPage = () => {
    if (currentPath === '/about') return <AboutUs />;
    if (currentPath === '/faq') return <FAQ />;
    if (currentPath === '/why-trust-us') return <WhyTrustUs />;
    if (currentPath === '/login') {
      return (
        <Login
          onClose={() => navigateTo('/')}
          onSwitchToRegister={() => navigateTo('/signup')}
        />
      );
    }
    if (currentPath === '/signup') {
      return (
        <Register
          onClose={() => navigateTo('/')}
          onSwitchToLogin={() => navigateTo('/login')}
        />
      );
    }

    return renderHomePage();
  };

  return (
    <div className={`app-container ${antigravityMode ? 'antigravity-mode' : ''}`}>
      <header className="app-header">
        <div className="header-top">
          <div className="logo-container" onClick={toggleAntigravity} title="Click for Easter Egg!">
            <img src="/mindcup-logo.png" alt="MindCup Logo" className="logo-image" />
          </div>
          <nav className="header-nav">
            <button className={`nav-btn ${currentPath === '/' ? 'active' : ''}`} onClick={() => navigateTo('/')}>Home</button>
            <button className={`nav-btn ${currentPath === '/about' ? 'active' : ''}`} onClick={() => navigateTo('/about')}>About Us</button>
            <button className={`nav-btn ${currentPath === '/faq' ? 'active' : ''}`} onClick={() => navigateTo('/faq')}>FAQ</button>
            <button className={`nav-btn ${currentPath === '/why-trust-us' ? 'active' : ''}`} onClick={() => navigateTo('/why-trust-us')}>Why Trust Us</button>

            {isAuthenticated() ? (
              <>
                <div className="user-info">
                  <span className="user-name">{user?.name}</span>
                  <span className="user-role">{user?.role}</span>
                </div>
                <button className="nav-btn logout-btn" onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <button className={`nav-btn auth-btn ${currentPath === '/login' ? 'active' : ''}`} onClick={() => navigateTo('/login')}>Login</button>
                <button className={`nav-btn auth-btn-primary ${currentPath === '/signup' ? 'active' : ''}`} onClick={() => navigateTo('/signup')}>Sign Up</button>
              </>
            )}
          </nav>
        </div>
        <p className="tagline">Your mental health companion, curated just for you.</p>
      </header>
      {renderCurrentPage()}

      <footer className="app-footer">
        <p>&copy; 2026 MindCup. Mental wellness, simplified.</p>
      </footer>
    </div>
  );
}
