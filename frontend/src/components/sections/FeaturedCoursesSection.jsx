import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Star, Users, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COURSES } from '../../data/mock';

const CourseCard = ({ course, isLocked = true }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative bg-white/[0.02] border border-white/10 overflow-hidden transition-all hover:border-[#D4AF37]/30"
    >
      {/* Image Container */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${isLocked ? 'brightness-50' : ''}`}
        />
        
        {/* Lock Overlay */}
        {isLocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <div className="w-14 h-14 bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
              <Lock className="w-6 h-6 text-white/70" />
            </div>
          </div>
        )}

        {/* Featured Badge */}
        {course.featured && (
          <div className="absolute top-3 left-3 bg-[#D4AF37] text-black text-xs font-bold px-3 py-1">
            DESTACADO
          </div>
        )}

        {/* Value Badge */}
        <div className="absolute top-3 right-3 bg-black/80 text-white text-xs font-medium px-2 py-1 border border-white/20">
          Valor: {course.value}€
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-semibold text-white mb-2 line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
          {course.title}
        </h3>
        <p className="text-sm text-white/50 mb-4">{course.instructor}</p>

        {/* Stats */}
        <div className="flex items-center gap-4 text-xs text-white/40 mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-[#D4AF37]" fill="#D4AF37" />
            <span>{course.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            <span>{(course.students / 1000).toFixed(1)}K</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{course.duration}</span>
          </div>
        </div>

        {/* Button */}
        <button
          disabled={isLocked}
          className={`w-full py-3 text-sm font-medium transition-all ${
            isLocked
              ? 'bg-white/5 text-white/40 cursor-not-allowed'
              : 'bg-[#D4AF37] text-black hover:bg-[#F4D03F]'
          }`}
        >
          {isLocked ? 'Desbloquear con Suscripción' : 'Acceder al Curso'}
        </button>
      </div>
    </motion.div>
  );
};

const FeaturedCoursesSection = ({ user }) => {
  const featuredCourses = COURSES.filter(c => c.featured).slice(0, 4);

  return (
    <section className="relative py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12"
        >
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
              Cursos <span className="text-gold-gradient">Destacados</span>
            </h2>
            <p className="text-white/60">
              Los cursos más populares de nuestra plataforma
            </p>
          </div>
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-[#F4D03F] transition-colors font-medium"
          >
            <span>Ver todos los cursos</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} isLocked={!user?.subscription} />
          ))}
        </motion.div>

        {/* CTA Banner */}
        {!user?.subscription && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 p-8 bg-gradient-to-r from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/30 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-white mb-2">
                ¿Quieres acceder a TODOS los cursos?
              </h3>
              <p className="text-white/60">
                Desbloquea +100 cursos premium por solo 0,89€ al día
              </p>
            </div>
            <Link to="/#precios" className="btn-gold whitespace-nowrap">
              Ver Planes
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FeaturedCoursesSection;
