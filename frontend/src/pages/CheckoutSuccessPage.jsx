import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle, Loader2, XCircle, ArrowRight } from 'lucide-react';
import { useAuth, getAuthHeaders } from '../App';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/ui/WhatsAppButton';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CheckoutSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const [status, setStatus] = useState('checking'); // checking, paid, expired, error
  const [attempts, setAttempts] = useState(0);
  const maxAttempts = 10;

  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (!sessionId) {
      setStatus('error');
      return;
    }

    const pollPaymentStatus = async () => {
      try {
        const response = await fetch(`${API}/subscriptions/status/${sessionId}`, {
          headers: getAuthHeaders()
        });

        if (response.ok) {
          const data = await response.json();

          if (data.status === 'paid') {
            setStatus('paid');
            // Refresh user data to get updated subscription
            await refreshUser();
            return;
          } else if (data.status === 'expired') {
            setStatus('expired');
            return;
          }
        }

        // Continue polling if not yet resolved
        if (attempts < maxAttempts) {
          setAttempts(prev => prev + 1);
          setTimeout(pollPaymentStatus, 2000);
        } else {
          setStatus('error');
        }
      } catch (error) {
        console.error('Error checking payment status:', error);
        if (attempts < maxAttempts) {
          setAttempts(prev => prev + 1);
          setTimeout(pollPaymentStatus, 2000);
        } else {
          setStatus('error');
        }
      }
    };

    pollPaymentStatus();
  }, [sessionId, attempts, refreshUser]);

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-2xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          {status === 'checking' && (
            <>
              <Loader2 className="w-20 h-20 text-[#D4AF37] mx-auto mb-6 animate-spin" />
              <h1 className="font-display text-3xl font-bold text-white mb-4">
                Verificando tu pago...
              </h1>
              <p className="text-white/60">
                Por favor espera mientras confirmamos tu suscripción.
              </p>
            </>
          )}

          {status === 'paid' && (
            <>
              <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
              <h1 className="font-display text-3xl font-bold text-white mb-4">
                ¡Pago Completado!
              </h1>
              <p className="text-white/60 mb-8">
                Tu suscripción está activa. Ya tienes acceso a todos los cursos premium.
              </p>
              <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 p-6 mb-8">
                <h2 className="font-semibold text-white mb-2">
                  Bienvenido a Academia Emporio
                </h2>
                <p className="text-white/60 text-sm">
                  Tu precio de 27€/mes está bloqueado DE POR VIDA.
                  Disfruta de más de 100 cursos premium.
                </p>
              </div>
              <Link
                to="/catalogo"
                className="btn-gold inline-flex items-center gap-2"
              >
                <span>Explorar Cursos</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </>
          )}

          {status === 'expired' && (
            <>
              <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <XCircle className="w-12 h-12 text-red-500" />
              </div>
              <h1 className="font-display text-3xl font-bold text-white mb-4">
                Sesión Expirada
              </h1>
              <p className="text-white/60 mb-8">
                La sesión de pago ha expirado. Por favor, intenta de nuevo.
              </p>
              <Link to="/#precios" className="btn-gold inline-block">
                Ver Planes
              </Link>
            </>
          )}

          {status === 'error' && (
            <>
              <div className="w-20 h-20 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <XCircle className="w-12 h-12 text-yellow-500" />
              </div>
              <h1 className="font-display text-3xl font-bold text-white mb-4">
                Error de Verificación
              </h1>
              <p className="text-white/60 mb-8">
                No pudimos verificar tu pago. Si completaste el pago, contacta con soporte.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/34600000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  Contactar Soporte
                </a>
                <Link to="/#precios" className="btn-gold">
                  Intentar de Nuevo
                </Link>
              </div>
            </>
          )}
        </motion.div>
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default CheckoutSuccessPage;
