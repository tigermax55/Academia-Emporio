import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Crown, ArrowRight } from 'lucide-react';
import { PRICING_PLANS, CATEGORIES } from '../../data/mock';

const PricingSection = ({ onSelectPlan }) => {
  return (
    <section id="precios" className="relative py-24 bg-black">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Elige Tu <span className="text-gold-gradient">Plan de Acceso</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Asegura tu precio de por vida. Aunque suba después, tú mantendrás tu tarifa para siempre.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative p-8 ${
                plan.popular
                  ? 'bg-gradient-to-b from-[#D4AF37]/10 to-transparent border-2 border-[#D4AF37]'
                  : 'bg-white/[0.02] border border-white/10'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-black px-6 py-1 text-sm font-bold">
                  MÁS POPULAR
                </div>
              )}

              {/* Plan Icon */}
              <div className={`w-14 h-14 mb-6 flex items-center justify-center ${
                plan.popular ? 'bg-[#D4AF37]' : 'bg-white/10 border border-white/20'
              }`}>
                {plan.popular ? (
                  <Crown className="w-7 h-7 text-black" />
                ) : (
                  <Zap className="w-7 h-7 text-[#D4AF37]" />
                )}
              </div>

              {/* Plan Name */}
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                {plan.name}
              </h3>
              <p className="text-white/50 text-sm mb-6">{plan.description}</p>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-white">{plan.price}€</span>
                  <span className="text-white/50">/mes</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-sm text-white/40 line-through">{plan.originalPrice}€/mes</span>
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5">
                    AHORRA {Math.round((1 - plan.price / plan.originalPrice) * 100)}%
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                      plan.popular ? 'text-[#D4AF37]' : 'text-white/50'
                    }`} />
                    <span className="text-sm text-white/70">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={() => onSelectPlan(plan.id)}
                className={`w-full py-4 font-semibold flex items-center justify-center gap-2 transition-all ${
                  plan.popular
                    ? 'btn-gold animate-pulse-gold'
                    : 'btn-ghost'
                }`}
              >
                <span>{plan.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Daily Cost */}
              <p className="text-center text-xs text-white/40 mt-4">
                Solo {(plan.price / 30).toFixed(2)}€ al día
              </p>
            </motion.div>
          ))}
        </div>

        {/* Value Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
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
