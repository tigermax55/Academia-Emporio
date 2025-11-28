import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Lock, Star, Users, Clock, Search, X, ChevronDown } from 'lucide-react';
import { useAuth, getAuthHeaders } from '../App';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/ui/WhatsAppButton';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CourseCard = ({ course }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white/[0.02] border border-white/10 overflow-hidden transition-all hover:border-[#D4AF37]/30"
    >
      {/* Image Container */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${course.is_locked ? 'brightness-50' : ''}`}
        />
        
        {/* Lock Overlay */}
        {course.is_locked && (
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
          disabled={course.is_locked}
          className={`w-full py-3 text-sm font-medium transition-all ${
            course.is_locked
              ? 'bg-white/5 text-white/40 cursor-not-allowed'
              : 'bg-[#D4AF37] text-black hover:bg-[#F4D03F]'
          }`}
        >
          {course.is_locked ? 'Desbloquear con Suscripción' : 'Acceder al Curso'}
        </button>
      </div>
    </motion.div>
  );
};

const CatalogPage = ({ onSelectPlan }) => {
  const { user, login } = useAuth();
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Fetch courses and categories from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [coursesRes, categoriesRes] = await Promise.all([
          fetch(`${API}/courses`, { headers: getAuthHeaders() }),
          fetch(`${API}/categories`)
        ]);

        if (coursesRes.ok) {
          const coursesData = await coursesRes.json();
          setCourses(coursesData.courses);
        }

        if (categoriesRes.ok) {
          const categoriesData = await categoriesRes.json();
          setCategories(categoriesData.categories);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]); // Refetch when user changes

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-black pt-20 flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Hero */}
      <section className="pt-12 pb-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Catálogo de <span className="text-gold-gradient">Cursos Premium</span>
            </h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Explora más de 100 cursos de los mejores instructores del mundo hispanohablante
            </p>
          </motion.div>

          {/* Search & Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                placeholder="Buscar cursos o instructores..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white placeholder-white/40 pl-12 pr-4 py-3 focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-white/40 hover:text-white" />
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="appearance-none bg-white/5 border border-white/10 text-white px-4 py-3 pr-10 focus:outline-none focus:border-[#D4AF37]/50 transition-colors min-w-[200px]"
              >
                <option value="all" className="bg-black">Todas las categorías</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id} className="bg-black">
                    {cat.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
            </div>
          </div>

          {/* Results Count */}
          <p className="text-white/50 text-sm mb-6">
            Mostrando {filteredCourses.length} de {courses.length} cursos
          </p>

          {/* Course Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          {/* Empty State */}
          {filteredCourses.length === 0 && (
            <div className="text-center py-16">
              <p className="text-white/50 text-lg mb-4">No se encontraron cursos</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="text-[#D4AF37] hover:text-[#F4D03F] font-medium"
              >
                Limpiar filtros
              </button>
            </div>
          )}

          {/* CTA Banner */}
          {user && user.subscription?.status !== 'active' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 p-8 bg-gradient-to-r from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/30 text-center"
            >
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                Desbloquea TODOS los cursos por solo 27€/mes
              </h3>
              <p className="text-white/60 mb-6">
                Acceso ilimitado a más de 100 cursos premium. Cancela cuando quieras.
              </p>
              <button
                onClick={() => onSelectPlan('complete')}
                className="btn-gold inline-block"
              >
                Suscribirme Ahora
              </button>
            </motion.div>
          )}

          {!user && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 p-8 bg-gradient-to-r from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/30 text-center"
            >
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                Inicia sesión para acceder a los cursos
              </h3>
              <p className="text-white/60 mb-6">
                Regístrate con Google y desbloquea todo el contenido premium.
              </p>
              <button
                onClick={login}
                className="btn-gold inline-block"
              >
                Acceder con Google
              </button>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default CatalogPage;
