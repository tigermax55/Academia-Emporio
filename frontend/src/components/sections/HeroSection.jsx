import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Star, Users, Clock, ArrowRight, Shield, Zap, Award } from 'lucide-react';
import { STATS } from '../../data/mock';

const HeroSection = ({ onGetStarted }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num) => num.toString().padStart(2, '0');

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#D4AF37]/5 rounded-full blur-[150px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-4 py-2 mb-8"
          >
            <Zap className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-sm text-[#D4AF37] font-medium">
              OFERTA DE LANZAMIENTO • Precio sube pronto
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-6"
          >
            <span className="text-white">+{STATS.totalCourses} Cursos Premium</span>
            <br />
            <span className="text-gold-gradient">valorados en +{STATS.totalValue.toLocaleString()}€</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl sm:text-2xl text-white/70 mb-4 max-w-3xl mx-auto"
          >
            Por solo <span className="text-[#D4AF37] font-bold text-3xl">27€/mes</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-lg text-white/50 mb-8 max-w-2xl mx-auto"
          >
            Acceso ilimitado a los mejores cursos de trading, ecommerce, marketing, IA y mucho más.
            Todo en un solo lugar, estilo Netflix.
          </motion.p>

          {/* Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center gap-4 mb-10"
          >
            {[
              { value: timeLeft.days, label: 'DÍAS' },
              { value: timeLeft.hours, label: 'HORAS' },
              { value: timeLeft.minutes, label: 'MIN' },
              { value: timeLeft.seconds, label: 'SEG' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 sm:w-20 h-16 sm:h-20 bg-white/5 border border-[#D4AF37]/30 flex items-center justify-center mb-2">
                  <span className="text-2xl sm:text-3xl font-bold text-[#D4AF37]">
                    {formatNumber(item.value)}
                  </span>
                </div>
                <span className="text-xs text-white/40">{item.label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <button
              onClick={onGetStarted}
              className="btn-gold text-lg px-10 py-4 flex items-center gap-3 animate-pulse-gold"
            >
              <span>Acceso Inmediato</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="btn-ghost text-lg px-10 py-4 flex items-center gap-3">
              <Play className="w-5 h-5" />
              <span>Ver Demo</span>
            </button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap justify-center gap-8 text-white/50"
          >
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-sm">Garantía 7 días</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-sm">+{(STATS.totalStudents / 1000).toFixed(0)}K estudiantes</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-sm">Precio bloqueado de por vida</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default HeroSection;
