import React, { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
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
import CheckoutPage from './pages/CheckoutPage';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Auth Context
export const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

// Helper to get auth headers
export const getAuthHeaders = () => {
  const token = localStorage.getItem('session_token');
  if (token) {
    return { 'Authorization': `Bearer ${token}` };
  }
  return {};
};

// Landing Page Component
const LandingPage = ({ onSelectPlan }) => {
  const { user } = useAuth();
  
  return (
    <div className="min-h-screen bg-black">
      <main>
        <HeroSection onGetStarted={() => onSelectPlan('complete')} />
        <VideoSection />
        <CategoriesSection />
        <FeaturedCoursesSection user={user} />
        <TestimonialsSection />
        <PricingSection onSelectPlan={onSelectPlan} />
        <UpcomingSection />
        <FAQSection />
        <CTASection onGetStarted={() => onSelectPlan('complete')} />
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

  // Function to create checkout session
  const createCheckoutSession = useCallback(async () => {
    console.log('Creating checkout session...');
    
    try {
      const response = await fetch(`${API}/subscriptions/checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders()
        },
        body: JSON.stringify({
          plan_id: 'complete',
          origin_url: window.location.origin
        })
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Redirecting to Stripe:', data.checkout_url);
        window.location.href = data.checkout_url;
      } else {
        const error = await response.json();
        console.error('Checkout error:', error);
        alert(error.detail || 'Error al crear el checkout');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Error al procesar el pago');
    }
  }, []);

  // Process session after Google login
  const processSessionId = useCallback(async (sessionId) => {
    try {
      console.log('Processing session ID from Google login...');
      
      // Get session data from Emergent Auth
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
        console.log('Got session data for:', sessionData.email);
        
        // Store session in our backend
        const storeResponse = await fetch(`${API}/auth/session`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(sessionData)
        });

        if (storeResponse.ok) {
          const userData = await storeResponse.json();
          console.log('Session stored, user:', userData.email);
          
          // Save token to localStorage
          localStorage.setItem('session_token', sessionData.session_token);
          
          setUser(userData);
          return userData;
        } else {
          console.error('Failed to store session');
        }
      } else {
        console.error('Failed to get session data from Emergent Auth');
      }
    } catch (error) {
      console.error('Session processing error:', error);
    }
    return null;
  }, []);

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        // Check for session_id in URL fragment (after Google auth redirect)
        const hashParams = new URLSearchParams(window.location.hash.slice(1));
        const sessionId = hashParams.get('session_id');
        
        // Check for pending checkout
        const pendingCheckout = localStorage.getItem('pendingCheckout');
        console.log('Checking session... pendingCheckout:', pendingCheckout, 'sessionId:', sessionId ? 'yes' : 'no');

        if (sessionId) {
          // New login from Google
          console.log('Processing new Google login...');
          const userData = await processSessionId(sessionId);
          
          // Clean URL fragment
          window.history.replaceState(null, '', window.location.pathname);
          
          if (userData && pendingCheckout) {
            console.log('Login successful with pending checkout, redirecting to Stripe...');
            localStorage.removeItem('pendingCheckout');
            setLoading(false);
            // Small delay then redirect to checkout
            setTimeout(() => createCheckoutSession(), 1000);
            return;
          }
        } else {
          // Check existing session from localStorage
          const token = localStorage.getItem('session_token');
          if (token) {
            console.log('Found existing session token, validating...');
            const response = await fetch(`${API}/auth/me`, {
              headers: getAuthHeaders()
            });
            
            if (response.ok) {
              const userData = await response.json();
              console.log('Existing session valid for:', userData.email);
              setUser(userData);
              
              // Check for pending checkout with existing session
              if (pendingCheckout) {
                console.log('Existing user with pending checkout, redirecting to Stripe...');
                localStorage.removeItem('pendingCheckout');
                setLoading(false);
                setTimeout(() => createCheckoutSession(), 500);
                return;
              }
            } else {
              // Token expired, clear it
              console.log('Session token expired, clearing...');
              localStorage.removeItem('session_token');
            }
          }
        }
      } catch (error) {
        console.error('Session check error:', error);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, [processSessionId, createCheckoutSession]);

  const handleLogin = useCallback((goToCheckout = false) => {
    if (goToCheckout) {
      console.log('Setting pending checkout before login');
      localStorage.setItem('pendingCheckout', 'complete');
    }
    const redirectUrl = encodeURIComponent(window.location.origin + '/catalogo');
    window.location.href = `https://auth.emergentagent.com/?redirect=${redirectUrl}`;
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      await fetch(`${API}/auth/logout`, {
        method: 'POST',
        headers: getAuthHeaders()
      });
      localStorage.removeItem('session_token');
      localStorage.removeItem('pendingCheckout');
      setUser(null);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, [navigate]);

  const handleSelectPlan = useCallback(async (planId) => {
    console.log('handleSelectPlan called, user:', user?.email);
    
    if (!user) {
      console.log('No user, redirecting to login with checkout intent');
      handleLogin(true);
      return;
    }

    if (user.subscription?.status === 'active') {
      alert('Ya tienes una suscripción activa');
      navigate('/catalogo');
      return;
    }

    await createCheckoutSession();
  }, [user, handleLogin, navigate, createCheckoutSession]);

  const refreshUser = useCallback(async () => {
    try {
      const response = await fetch(`${API}/auth/me`, {
        headers: getAuthHeaders()
      });
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      }
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  }, []);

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
    refreshUser,
    getAuthHeaders
  };

  return (
    <AuthContext.Provider value={authValue}>
      <Header user={user} onLogin={() => handleLogin(false)} onLogout={handleLogout} />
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
          path="/checkout"
          element={<CheckoutPage />}
        />
        <Route
          path="/checkout/success"
          element={<CheckoutSuccessPage />}}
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
