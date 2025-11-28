import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { UPCOMING_COURSES } from '../../data/mock';

const UpcomingSection = () => {
  return (
    <section id="novedades" className="relative py-24 bg-black">
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-sm text-[#D4AF37] font-medium">
              NUEVOS CURSOS CADA MES
            </span>
          </div>
          
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Próximamente en <span className="text-gold-gradient">Academia Emporio</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Como miembro, tendrás acceso automático a todo el contenido nuevo sin costo adicional
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {UPCOMING_COURSES.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative overflow-hidden bg-white/[0.02] border border-white/10 p-6 group hover:border-[#D4AF37]/30 transition-all"
            >
              {/* Shimmer Effect */}
              <div className="absolute inset-0 animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Coming Soon Badge */}
              <div className="inline-flex items-center gap-1 bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-medium px-2 py-1 mb-4">
                <Calendar className="w-3 h-3" />
                <span>{course.date}</span>
              </div>

              <h3 className="font-semibold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                {course.title}
              </h3>
              <p className="text-sm text-white/50">
                Por {course.instructor}
              </p>

              {/* Hover Arrow */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-5 h-5 text-[#D4AF37]" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 p-6 bg-gradient-to-r from-[#D4AF37]/5 to-transparent border border-[#D4AF37]/20 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <p className="text-white font-medium">Añadimos 5-10 cursos nuevos cada mes</p>
              <p className="text-sm text-white/50">Incluidos en tu suscripción sin costo extra</p>
            </div>
          </div>
          <a href="#precios" className="text-[#D4AF37] hover:text-[#F4D03F] font-medium flex items-center gap-2 transition-colors">
            <span>Suscribirme ahora</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default UpcomingSection;
