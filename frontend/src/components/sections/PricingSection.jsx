import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Crown, ArrowRight, Shield, Clock } from 'lucide-react';
import { useAuth } from '../../App';

const PricingSection = ({ onSelectPlan }) => {
  const { user } = useAuth();
  
  const plan = {
    id: 'complete',
    name: 'Plan Completo',
    price: 27,
    originalPrice: 81,
    description: 'Acceso TOTAL a toda la academia',
    features: [
      '+100 cursos premium incluidos',
      'Todas las categorías desbloqueadas',
      'Nuevos cursos cada mes GRATIS',
      'Acceso de por vida al precio',
      'Soporte prioritario 24/7',
      'Certificados de finalización',
      'Comunidad privada exclusiva',
      'Bonus: Sesiones grupales mensuales'
    ]
  };

  const isSubscribed = user?.subscription?.status === 'active';

  return (
    <section id="precios" className="relative py-24 bg-black">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Urgency Badge */}
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 px-4 py-2 mb-6">
            <Zap className="w-4 h-4 text-red-500" />
            <span className="text-sm text-red-400 font-medium">
              ¡OFERTA LIMITADA! Precio sube a 81€ el próximo mes
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Un Solo Plan, <span className="text-gold-gradient">Acceso Total</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Sin complicaciones. Accede a todos los cursos por un precio único.
            Asegura tu precio de por vida.
          </p>
        </motion.div>

        {/* Single Plan Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative p-8 md:p-10 bg-gradient-to-b from-[#D4AF37]/10 to-transparent border-2 border-[#D4AF37]"
        >
          {/* Popular Badge */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-black px-6 py-1 text-sm font-bold">
            ACCESO COMPLETO
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            {/* Left: Plan Details */}
            <div className="flex-1">
              {/* Plan Icon & Name */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-[#D4AF37] flex items-center justify-center">
                  <Crown className="w-7 h-7 text-black" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {plan.name}
                  </h3>
                  <p className="text-white/50 text-sm">{plan.description}</p>
                </div>
              </div>

              {/* Features Grid */}
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-5 h-5 mt-0.5 flex-shrink-0 text-[#D4AF37]" />
                    <span className="text-sm text-white/70">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Price & CTA */}
            <div className="flex-shrink-0 text-center md:text-right">
              {/* Price */}
              <div className="mb-4">
                <div className="flex items-baseline justify-center md:justify-end gap-2">
                  <span className="text-5xl font-bold text-white">{plan.price}€</span>
                  <span className="text-white/50">/mes</span>
                </div>
                <div className="flex items-center justify-center md:justify-end gap-2 mt-2">
                  <span className="text-sm text-white/40 line-through">{plan.originalPrice}€/mes</span>
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5">
                    AHORRA {Math.round((1 - plan.price / plan.originalPrice) * 100)}%
                  </span>
                </div>
                <p className="text-xs text-white/40 mt-2">
                  Solo {(plan.price / 30).toFixed(2)}€ al día
                </p>
              </div>

              {/* CTA Button */}
              {isSubscribed ? (
                <div className="bg-green-500/20 border border-green-500/30 px-6 py-3 text-green-400 font-medium">
                  ✓ Ya estás suscrito
                </div>
              ) : (
                <button
                  onClick={() => onSelectPlan('complete')}
                  className="btn-gold w-full md:w-auto px-8 py-4 font-semibold flex items-center justify-center gap-2 animate-pulse-gold"
                >
                  <span>Acceso Inmediato</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}

              {/* Trust Badges */}
              <div className="flex items-center justify-center md:justify-end gap-4 mt-4 text-xs text-white/40">
                <div className="flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  <span>7 días garantía</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>Cancela cuando quieras</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Value Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-white/[0.02] border border-white/10 p-8">
            <p className="text-white/60 mb-2">Valor total de los cursos:</p>
            <p className="text-3xl font-bold text-white mb-2">
              <span className="line-through text-white/40">26.456€</span>
              <span className="text-[#D4AF37] ml-3">27€/mes</span>
            </p>
            <p className="text-sm text-[#D4AF37]">
              Estás ahorrando más del 99%
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
