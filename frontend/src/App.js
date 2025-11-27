import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import './App.css';

// Layout Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/ui/WhatsAppButton';

// Section Components
import HeroSection from './components/sections/HeroSection';
import VideoSection from './components/sections/VideoSection';
import CategoriesSection from './components/sections/CategoriesSection';
import FeaturedCoursesSection from './components/sections/FeaturedCoursesSection';
import PricingSection from './components/sections/PricingSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import UpcomingSection from './components/sections/UpcomingSection';
import FAQSection from './components/sections/FAQSection';
import CTASection from './components/sections/CTASection';

// Pages
import CatalogPage from './pages/CatalogPage';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Landing Page Component
const LandingPage = ({ user, onLogin, onLogout, onSelectPlan }) => {
  return (
    <div className="min-h-screen bg-black">
      <Header user={user} onLogin={onLogin} onLogout={onLogout} />
      <main>
        <HeroSection onGetStarted={onLogin} />
        <VideoSection />
        <CategoriesSection />
        <FeaturedCoursesSection user={user} />
        <TestimonialsSection />
        <PricingSection onSelectPlan={onSelectPlan} />
        <UpcomingSection />
        <FAQSection />
        <CTASection onGetStarted={onLogin} />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

// Main App Router Component
const AppRouter = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        // Check for session_id in URL fragment (after Google auth redirect)
        const hashParams = new URLSearchParams(window.location.hash.slice(1));
        const sessionId = hashParams.get('session_id');

        if (sessionId) {
          // Process new session
          await processSessionId(sessionId);
          // Clean URL fragment
          window.history.replaceState(null, '', window.location.pathname);
        } else {
          // Check existing session
          const response = await fetch(`${API}/auth/me`, {
            credentials: 'include'
          });
          if (response.ok) {
            const userData = await response.json();
            setUser(userData);
          }
        }
      } catch (error) {
        console.error('Session check error:', error);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const processSessionId = async (sessionId) => {
    try {
      const response = await fetch(
        'https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data',
        {
          headers: {
            'X-Session-ID': sessionId
          }
        }
      );

      if (response.ok) {
        const sessionData = await response.json();
        
        // Store session in backend
        const storeResponse = await fetch(`${API}/auth/session`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include',
          body: JSON.stringify(sessionData)
        });

        if (storeResponse.ok) {
          const userData = await storeResponse.json();
          setUser(userData);
        }
      }
    } catch (error) {
      console.error('Session processing error:', error);
    }
  };

  const handleLogin = () => {
    const redirectUrl = encodeURIComponent(window.location.origin + '/catalogo');
    window.location.href = `https://auth.emergentagent.com/?redirect=${redirectUrl}`;
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      });
      setUser(null);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleSelectPlan = (planId) => {
    if (!user) {
      handleLogin();
    } else {
      // Navigate to checkout
      navigate(`/checkout/${planId}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/60">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <LandingPage
            user={user}
            onLogin={handleLogin}
            onLogout={handleLogout}
            onSelectPlan={handleSelectPlan}
          />
        }
      />
      <Route
        path="/catalogo"
        element={
          <CatalogPage
            user={user}
            onLogin={handleLogin}
            onLogout={handleLogout}
          />
        }
      />
    </Routes>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </div>
  );
}

export default App;
