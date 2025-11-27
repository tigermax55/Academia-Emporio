import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Clock, Zap } from 'lucide-react';

const CTASection = ({ onGetStarted }) => {
  return (
    <section className="relative py-24 bg-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37]/10 rounded-full blur-[200px]" />
      
      {/* Gold Border Top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Urgency Badge */}
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 px-4 py-2 mb-8">
            <Clock className="w-4 h-4 text-red-500 animate-pulse" />
            <span className="text-sm text-red-400 font-medium">
              PRECIO DE LANZAMIENTO • Oferta termina pronto
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            ¿Listo Para <span className="text-gold-gradient">Transformar Tu Vida</span>?
          </h2>
          
          <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
            Accede a más de 100 cursos premium valorados en +26.456€ por solo <span className="text-[#D4AF37] font-bold">27€/mes</span>.
            Precio bloqueado de por vida para los primeros miembros.
          </p>

          {/* CTA Button */}
          <button
            onClick={onGetStarted}
            className="btn-gold text-lg px-12 py-5 flex items-center gap-3 mx-auto mb-8 animate-pulse-gold"
          >
            <span>Quiero Acceso Ahora</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/50">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#D4AF37]" />
              <span>Garantía de 7 días</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#D4AF37]" />
              <span>Acceso inmediato</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              <span>Cancela cuando quieras</span>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Gold Border Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
    </section>
  );
};

export default CTASection;
