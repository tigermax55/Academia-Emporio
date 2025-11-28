import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, AlertCircle } from 'lucide-react';
import { useAuth, getAuthHeaders } from '../App';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CheckoutPage = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [waitingForAuth, setWaitingForAuth] = useState(true);

  useEffect(() => {
    const initiateCheckout = async () => {
      // Check if there's a session_id being processed from URL hash
      const hashParams = new URLSearchParams(window.location.hash.slice(1));
      const sessionId = hashParams.get('session_id');
      
      if (sessionId) {
        // Session is being processed, wait for user to be set
        console.log('Session ID detected, waiting for authentication to complete...');
        setWaitingForAuth(true);
        return;
      }
      
      setWaitingForAuth(false);

      // If not logged in and no session_id, redirect to login with checkout intent
      if (!user) {
        console.log('No user, redirecting to login...');
        login(true); // true = go to checkout after login
        return;
      }

      // If already subscribed, go to catalog
      if (user.subscription?.status === 'active') {
        alert('Ya tienes una suscripción activa');
        navigate('/catalogo');
        return;
      }

      // Create checkout session
      setProcessing(true);
      try {
        console.log('Creating checkout session for:', user.email);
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
          const errorData = await response.json();
          setError(errorData.detail || 'Error al crear el checkout');
          setProcessing(false);
        }
      } catch (err) {
        console.error('Checkout error:', err);
        setError('Error al procesar el pago');
        setProcessing(false);
      }
    };

    initiateCheckout();
  }, [user, login, navigate]);

  // Once user is set after auth, retry checkout
  useEffect(() => {
    if (waitingForAuth && user) {
      console.log('Authentication completed, retrying checkout...');
      setWaitingForAuth(false);
      
      // Check subscription status
      if (user.subscription?.status === 'active') {
        alert('Ya tienes una suscripción activa');
        navigate('/catalogo');
        return;
      }

      // Proceed with checkout
      const createCheckout = async () => {
        setProcessing(true);
        try {
          console.log('Creating checkout session for:', user.email);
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
            const errorData = await response.json();
            setError(errorData.detail || 'Error al crear el checkout');
            setProcessing(false);
          }
        } catch (err) {
          console.error('Checkout error:', err);
          setError('Error al procesar el pago');
          setProcessing(false);
        }
      };

      createCheckout();
    }
  }, [user, waitingForAuth, navigate]);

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
          {waitingForAuth ? 'Completando autenticación...' : 
           processing ? 'Preparando tu suscripción...' : 'Cargando...'}
        </h1>
        <p className="text-white/60">
          {waitingForAuth ? 'Validando tu sesión' : 'Serás redirigido a la pasarela de pago de Stripe'}
        </p>
      </div>
    </div>
  );
};

export default CheckoutPage;
