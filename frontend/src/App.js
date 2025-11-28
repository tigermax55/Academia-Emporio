import React, { useState, useEffect, createContext, useContext } from 'react';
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
import CheckoutSuccessPage from './pages/CheckoutSuccessPage';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Auth Context
export const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

// Landing Page Component
const LandingPage = ({ onSelectPlan }) => {
  const { user, login } = useAuth();
  
  return (
    <div className="min-h-screen bg-black">
      <main>
        <HeroSection onGetStarted={login} />
        <VideoSection />
        <CategoriesSection />
        <FeaturedCoursesSection user={user} />
        <TestimonialsSection />
        <PricingSection onSelectPlan={onSelectPlan} />
        <UpcomingSection />
        <FAQSection />
        <CTASection onGetStarted={login} />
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
          setLoading(true);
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

  const handleLogin = (returnToCheckout = false) => {
    // If returnToCheckout is true, save intent to localStorage
    if (returnToCheckout) {
      localStorage.setItem('pendingCheckout', 'complete');
    }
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
      localStorage.removeItem('pendingCheckout');
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Check for pending checkout after login
  useEffect(() => {
    const checkPendingCheckout = async () => {
      const pendingCheckout = localStorage.getItem('pendingCheckout');
      if (pendingCheckout && user) {
        localStorage.removeItem('pendingCheckout');
        // Trigger checkout
        await handleSelectPlan(pendingCheckout);
      }
    };
    
    if (user && !loading) {
      checkPendingCheckout();
    }
  }, [user, loading]);

  const handleSelectPlan = async (planId, categoryId = null) => {
    if (!user) {
      // Save checkout intent and redirect to login
      handleLogin(true);
      return;
    }

    // Check if already subscribed
    if (user.subscription?.status === 'active') {
      alert('Ya tienes una suscripción activa');
      navigate('/catalogo');
      return;
    }

    try {
      const response = await fetch(`${API}/subscriptions/checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          plan_id: planId,
          category_id: categoryId,
          origin_url: window.location.origin
        })
      });

      if (response.ok) {
        const data = await response.json();
        // Redirect to Stripe checkout
        window.location.href = data.checkout_url;
      } else {
        const error = await response.json();
        alert(error.detail || 'Error al crear el checkout');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Error al procesar el pago');
    }
  };

  const refreshUser = async () => {
    try {
      const response = await fetch(`${API}/auth/me`, {
        credentials: 'include'
      });
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      }
    } catch (error) {
      console.error('Error refreshing user:', error);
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

  const authValue = {
    user,
    setUser,
    login: handleLogin,
    logout: handleLogout,
    refreshUser
  };

  return (
    <AuthContext.Provider value={authValue}>
      <Header user={user} onLogin={handleLogin} onLogout={handleLogout} />
      <Routes>
        <Route
          path="/"
          element={<LandingPage onSelectPlan={handleSelectPlan} />}
        />
        <Route
          path="/catalogo"
          element={<CatalogPage onSelectPlan={handleSelectPlan} />}
        />
        <Route
          path="/checkout/success"
          element={<CheckoutSuccessPage />}
        />
      </Routes>
    </AuthContext.Provider>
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
