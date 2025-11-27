import React from 'react';
import { Link } from 'react-router-dom';
import { Crown, Mail, MessageCircle, Instagram, Youtube, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    producto: [
      { name: 'Catálogo', path: '/catalogo' },
      { name: 'Precios', path: '/#precios' },
      { name: 'Novedades', path: '/#novedades' }
    ],
    soporte: [
      { name: 'FAQ', path: '/#faq' },
      { name: 'Contacto', path: '/contacto' },
      { name: 'WhatsApp', path: 'https://wa.me/34600000000' }
    ],
    legal: [
      { name: 'Términos de Uso', path: '/terminos' },
      { name: 'Política de Privacidad', path: '/privacidad' },
      { name: 'Cookies', path: '/cookies' }
    ]
  };

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-sm">
                <Crown className="w-6 h-6 text-black" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Academia <span className="text-[#D4AF37]">Emporio</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-md">
              La plataforma de formación premium con más de 100 cursos de los mejores instructores del mundo hispanohablante. Aprende, crece y domina tu industria.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-[#D4AF37]/20 border border-white/10 hover:border-[#D4AF37]/30 transition-all"
              >
                <Instagram className="w-5 h-5 text-white/70 hover:text-[#D4AF37]" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-[#D4AF37]/20 border border-white/10 hover:border-[#D4AF37]/30 transition-all"
              >
                <Youtube className="w-5 h-5 text-white/70 hover:text-[#D4AF37]" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-[#D4AF37]/20 border border-white/10 hover:border-[#D4AF37]/30 transition-all"
              >
                <Twitter className="w-5 h-5 text-white/70 hover:text-[#D4AF37]" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Producto</h4>
            <ul className="space-y-3">
              {footerLinks.producto.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/60 hover:text-[#D4AF37] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Soporte</h4>
            <ul className="space-y-3">
              {footerLinks.soporte.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.path}
                    className="text-sm text-white/60 hover:text-[#D4AF37] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/60 hover:text-[#D4AF37] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {currentYear} Academia Emporio. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-2 text-sm text-white/40">
            <span>Hecho con</span>
            <span className="text-[#D4AF37]">♛</span>
            <span>para emprendedores</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
