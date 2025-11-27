import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const VideoSection = () => {
  return (
    <section className="relative py-20 bg-black">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Descubre el <span className="text-gold-gradient">Poder de Academia Emporio</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Mira cómo miles de personas están transformando sus vidas con nuestros cursos premium
          </p>
        </motion.div>

        {/* Video Container with Gold Border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative group"
        >
          {/* Outer Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#D4AF37] via-[#F4D03F] to-[#D4AF37] opacity-50 blur-lg group-hover:opacity-75 transition-opacity" />
          
          {/* Video Frame */}
          <div className="relative border-2 border-[#D4AF37] bg-black overflow-hidden">
            {/* Placeholder Image */}
            <div className="aspect-video bg-gradient-to-br from-gray-900 to-black relative">
              <img
                src="https://images.unsplash.com/photo-1579225663317-c0251b4369bc?w=1200&h=675&fit=crop"
                alt="Video Preview"
                className="w-full h-full object-cover opacity-60"
              />
              
              {/* Play Button */}
              <button className="absolute inset-0 flex items-center justify-center group/play">
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#D4AF37] flex items-center justify-center transition-transform group-hover/play:scale-110 animate-pulse-gold">
                  <Play className="w-10 h-10 sm:w-12 sm:h-12 text-black ml-1" fill="black" />
                </div>
              </button>

              {/* Overlay Text */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                <p className="text-white/80 text-sm sm:text-base">
                  “En 2 meses recuperé mi inversión x10” - Carlos M.
                </p>
              </div>
            </div>
          </div>

          {/* Corner Decorations */}
          <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-[#D4AF37]" />
          <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-[#D4AF37]" />
          <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-[#D4AF37]" />
          <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[#D4AF37]" />
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
