import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-900 text-brand-100 py-12 border-t border-brand-800">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">AMG Publicidad</h3>
            <p className="text-brand-300 max-w-sm">
              Conectando marcas con su audiencia a través del mejor impacto visual en el espacio urbano.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#benefits" className="hover:text-white transition-colors">Beneficios</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonios</a></li>
              <li><a href="#contact-form" className="hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2 text-brand-300">
              <li>✉️ hola@amgpublicidad.com</li>
              <li>📞 +52 555 123 4567</li>
              <li>📍 Av. Reforma 123, CDMX</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-brand-800 flex flex-col md:flex-row justify-between items-center text-sm text-brand-400">
          <p>&copy; {new Date().getFullYear()} AMG Publicidad Integral. Todos los derechos reservados.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            {/* Redes sociales (placeholders) */}
            <a href="https://www.facebook.com/amgpublicidadintegral/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
