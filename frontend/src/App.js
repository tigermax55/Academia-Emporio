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

  // Google OAuth handles auth via backend redirect + cookie, no need to process session manually

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        console.log('=== Checking session ===');
        
        // Simply check if user is logged in via cookie
        const response = await fetch(`${API}/auth/me`, {
          credentials: 'include'  // Important: send cookies
        });
        
        if (response.ok) {
          const userData = await response.json();
          console.log('✅ User logged in:', userData.email);
          setUser(userData);
        } else {
          console.log('No active session');
          setUser(null);
        }
      } catch (error) {
        console.error('Session check error:', error);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const handleLogin = useCallback(async (goToCheckout = false) => {
    try {
      console.log('Quick login - creating test user...');
      
      const response = await fetch(`${API}/auth/quick-login`, {
        method: 'POST',
        credentials: 'include',  // Important for cookies
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const userData = await response.json();
        console.log('Login successful:', userData.email);
        setUser(userData);
        
        // Redirect based on parameter
        if (goToCheckout) {
          navigate('/checkout');
        } else {
          navigate('/catalogo');
        }
      } else {
        console.error('Login failed');
        alert('Error al iniciar sesión. Por favor intenta de nuevo.');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Error al iniciar sesión. Por favor intenta de nuevo.');
    }
  }, [navigate]);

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
    
    // Always navigate to checkout page - it will handle login if needed
    navigate('/checkout');
  }, [navigate]);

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
