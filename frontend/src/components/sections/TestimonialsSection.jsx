import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/mock';

const TestimonialsSection = () => {
  return (
    <section className="relative py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Lo Que Dicen <span className="text-gold-gradient">Nuestros Estudiantes</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Más de 15.000 personas ya están transformando sus vidas
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative bg-white/[0.02] border border-white/10 p-6 hover:border-[#D4AF37]/30 transition-all group"
            >
              {/* Quote Icon */}
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-[#D4AF37] flex items-center justify-center">
                <Quote className="w-4 h-4 text-black" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#D4AF37]" fill="#D4AF37" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full border border-[#D4AF37]/30"
                />
                <div>
                  <p className="text-sm font-medium text-white">{testimonial.name}</p>
                  <p className="text-xs text-white/50">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social Proof Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16 py-8 border-t border-b border-white/10"
        >
          <div className="text-center">
            <p className="text-3xl font-bold text-[#D4AF37]">+15.000</p>
            <p className="text-sm text-white/50">Estudiantes activos</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-[#D4AF37]">4.9/5</p>
            <p className="text-sm text-white/50">Valoración media</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-[#D4AF37]">+100</p>
            <p className="text-sm text-white/50">Cursos premium</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-[#D4AF37]">+1.200h</p>
            <p className="text-sm text-white/50">De contenido</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
