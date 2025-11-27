import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ShoppingCart, TrendingUp, Brain, Megaphone, User, Target,
  Code, Share2, Search, Youtube, Video, DollarSign, Zap, Link as LinkIcon,
  Building, Dumbbell, Globe, Heart, BookOpen, PenTool, RefreshCw, Truck, Bitcoin, ArrowRight
} from 'lucide-react';
import { CATEGORIES } from '../../data/mock';

const iconMap = {
  ShoppingCart, TrendingUp, Brain, Megaphone, User, Target,
  Code, Share2, Search, Youtube, Video, DollarSign, Zap, Link: LinkIcon,
  Building, Dumbbell, Globe, Heart, BookOpen, PenTool, RefreshCw, Truck, Bitcoin
};

const CategoriesSection = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="relative py-24 bg-black">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Explora <span className="text-gold-gradient">+23 Categorías</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Desde trading hasta programación, tenemos todo lo que necesitas para dominar cualquier industria
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {CATEGORIES.slice(0, 12).map((category) => {
            const IconComponent = iconMap[category.icon] || ShoppingCart;
            
            return (
              <motion.div
                key={category.id}
                variants={item}
                whileHover={{ y: -4, borderColor: 'rgba(212, 175, 55, 0.5)' }}
                className="group bg-white/[0.02] border border-white/10 p-6 text-center cursor-pointer transition-all hover:bg-white/[0.05]"
              >
                <div className="w-12 h-12 mx-auto mb-4 bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-colors">
                  <IconComponent className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h3 className="text-sm font-medium text-white mb-1 group-hover:text-[#D4AF37] transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-white/40">{category.count} cursos</p>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-10"
        >
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-[#F4D03F] transition-colors font-medium"
          >
            <span>Ver todas las categorías</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CategoriesSection;
