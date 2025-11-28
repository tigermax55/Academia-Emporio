import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, AlertCircle } from 'lucide-react';
import { useAuth, getAuthHeaders } from '../App';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CheckoutPage = () => {
  const { user, login, authProcessing } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);

  // Clean up flags when coming from success or when component unmounts
  useEffect(() => {
    return () => {
      // Only clean up when actually leaving the page, not during re-renders
      const isLeavingCheckout = !window.location.pathname.includes('/checkout');
      if (isLeavingCheckout) {
        console.log('Leaving checkout page, cleaning up flags');
        sessionStorage.removeItem('checkoutLoginAttempted');
        sessionStorage.removeItem('checkoutSessionCreated');
      }
    };
  }, []);

  useEffect(() => {
    const initiateCheckout = async () => {
      const loginAttempted = sessionStorage.getItem('checkoutLoginAttempted') === 'true';
      const checkoutAttempted = sessionStorage.getItem('checkoutSessionCreated') === 'true';
      
      console.log('CheckoutPage useEffect:', { 
        hasUser: !!user, 
        authProcessing, 
        loginAttempted,
        checkoutAttempted 
      });

      // If authentication is being processed, wait
      if (authProcessing) {
        console.log('Authentication in progress, waiting...');
        return;
      }

      // If not logged in and haven't attempted login yet, redirect to login
      if (!user && !loginAttempted) {
        console.log('No user, redirecting to login...');
        sessionStorage.setItem('checkoutLoginAttempted', 'true');
        login(true); // true = go to checkout after login
        return;
      }

      // If still no user after login attempt, something went wrong
      if (!user && loginAttempted) {
        console.log('Login completed but no user found, waiting...');
        return;
      }

      // If already subscribed, go to catalog
      if (user && user.subscription?.status === 'active') {
        console.log('User already has active subscription, redirecting to catalog');
        sessionStorage.removeItem('checkoutLoginAttempted');
        sessionStorage.removeItem('checkoutSessionCreated');
        alert('Ya tienes una suscripción activa');
        navigate('/catalogo');
        return;
      }

      // Create checkout session only if we have a user and haven't tried yet
      if (user && !checkoutAttempted) {
        console.log('Creating checkout session for:', user.email);
        sessionStorage.setItem('checkoutSessionCreated', 'true');
        setProcessing(true);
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
            // Clear flags before redirecting
            sessionStorage.removeItem('checkoutLoginAttempted');
            sessionStorage.removeItem('checkoutSessionCreated');
            window.location.href = data.checkout_url;
          } else {
            const errorData = await response.json();
            console.error('Checkout creation failed:', errorData);
            setError(errorData.detail || 'Error al crear el checkout');
            setProcessing(false);
            sessionStorage.removeItem('checkoutSessionCreated'); // Allow retry on error
          }
        } catch (err) {
          console.error('Checkout error:', err);
          setError('Error al procesar el pago');
          setProcessing(false);
          sessionStorage.removeItem('checkoutSessionCreated'); // Allow retry on error
        }
      }
    };

    initiateCheckout();
  }, [user, login, navigate]);

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Error</h1>
          <p className="text-white/60 mb-6">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="btn-gold px-6 py-3"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="w-12 h-12 text-[#D4AF37] mx-auto mb-4 animate-spin" />
        <h1 className="text-xl font-semibold text-white mb-2">
          {authProcessing ? 'Completando autenticación...' : 
           processing ? 'Preparando tu suscripción...' : 'Cargando...'}
        </h1>
        <p className="text-white/60">
          {authProcessing ? 'Validando tu sesión' : 'Serás redirigido a la pasarela de pago de Stripe'}
        </p>
      </div>
    </div>
  );
};

export default CheckoutPage;
