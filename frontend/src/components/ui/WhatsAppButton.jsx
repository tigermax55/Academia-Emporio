import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const WhatsAppButton = () => {
  const whatsappNumber = '34600000000';
  const message = 'Hola, tengo una consulta sobre Academia Emporio';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#25D366] text-white px-5 py-3 shadow-lg hover:shadow-xl transition-shadow group"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="font-medium hidden sm:inline">Soporte 24/7</span>
      
      {/* Pulse Animation */}
      <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping" />
      <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full" />
    </motion.a>
  );
};

export default WhatsAppButton;
