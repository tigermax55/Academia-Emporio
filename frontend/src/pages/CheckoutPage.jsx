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
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    const initiateCheckout = async () => {
      console.log('=== CheckoutPage - Initiate Checkout ===');
      console.log('User:', user?.email || 'Not logged in');
      
      // If redirecting to Stripe, don't do anything
      if (redirecting) {
        console.log('Already redirecting to Stripe, skipping...');
        return;
      }

      // If no user, redirect to login
      if (!user) {
        console.log('No user found, redirecting to login with checkout return URL');
        const redirectUrl = encodeURIComponent(`${window.location.origin}/checkout`);
        window.location.href = `https://auth.emergentagent.com/?redirect=${redirectUrl}`;
        return;
      }

      // If already subscribed, go to catalog
      if (user.subscription?.status === 'active') {
        console.log('User already has active subscription');
        alert('Ya tienes una suscripción activa');
        navigate('/catalogo');
        return;
      }

      // Create checkout session
      console.log('User authenticated, creating Stripe checkout session...');
      setRedirecting(true);
      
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
          console.log('✅ Checkout session created successfully!');
          console.log('🔗 Redirecting to Stripe:', data.checkout_url);
          window.location.href = data.checkout_url;
        } else {
          const errorData = await response.json();
          console.error('❌ Checkout creation failed:', errorData);
          setError(errorData.detail || 'Error al crear el checkout');
          setRedirecting(false);
        }
      } catch (err) {
        console.error('❌ Checkout error:', err);
        setError('Error al procesar el pago');
        setRedirecting(false);
      }
    };

    initiateCheckout();
  }, [user, navigate, redirecting]);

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
