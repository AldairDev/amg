import React from 'react';
import ContactForm from '../components/ContactForm'; // Reusing contact form
import { CheckCircle2 } from 'lucide-react';

const PanelesPublicitarios: React.FC = () => {
  // Fotos de referencia que el usuario cambiará más adelante
  const galleryImages = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=1000&auto=format&fit=crop', // Carretera auto
      title: 'Panel en Vía Expresa',
      desc: 'Alta visibilidad para conductores y pasajeros en zonas de alto tráfico.',
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1563200055-e4dbca4841d1?q=80&w=1000&auto=format&fit=crop', // Ciudad panel
      title: 'Panel Torre Unipolar',
      desc: 'Impacto visual a gran distancia con ubicaciones estratégicas.',
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1563298723-dcfebaa392e3?q=80&w=1000&auto=format&fit=crop', // Building
      title: 'Muro Cortina',
      desc: 'Formatos gigantes sobre fachadas de edificios.',
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1572949645841-094f3a9c4c94?q=80&w=1000&auto=format&fit=crop', // Calle publicidad
      title: 'Panel Tradicional',
      desc: 'Gran formato ubicado en las principales avenidas y carreteras de la ciudad.',
    },
  ];

  return (
    <div className="flex flex-col flex-grow w-full">
      {/* Hero Section Específico para Paneles */}
      <section className="relative bg-brand-900 text-white min-h-[40vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1555529733-0e670560f4e1?q=80&w=1920&auto=format&fit=crop"
            alt="Paneles publicitarios background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-900 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full py-16">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Paneles Publicitarios
            </h1>
            <p className="text-xl text-brand-100 mb-8 max-w-xl">
              Publicidad exterior que impacta en la ciudad. Formatos espectaculares en las mejores ubicaciones para que tu marca no pase desapercibida.
            </p>
          </div>
        </div>
      </section>

      {/* Descripción y beneficios */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-l-4 border-brand-500 pl-4">Liderando el impacto visual</h2>
              <p className="text-gray-600 mb-6 text-lg">
                Nuestros paneles publicitarios ofrecen una exposición inigualable las 24 horas del día. Es el medio ideal para campañas sostenidas, lanzamientos de marca e información direccional.
              </p>
              <ul className="space-y-4">
                {[
                  'Presencia en puntos de mayor tránsito vehicular y peatonal.',
                  'Formatos de gran tamaño que generan impacto inmediato.',
                  'Excelente visibilidad tanto de día como de noche (modelos iluminados).',
                  'Cobertura a nivel nacional.'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-brand-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              {/* Foto Principal de referencia */}
              <img
                src="https://images.unsplash.com/photo-1550418290-a8d86ad674a6?q=80&w=1000&auto=format&fit=crop"
                alt="Panel publicitario impactante"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Galería / Catálogo (Fotos de Referencia) */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nuestros Formatos</h2>
            <p className="text-gray-600 text-lg">
              Explora algunos ejemplos de nuestros paneles.
              <span className="block mt-2 italic text-sm text-gray-500">(Nota: Estas son fotos de referencia, podrás modificarlas o subir las tuyas más adelante).</span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {galleryImages.map((image) => (
              <div key={image.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-64 overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{image.title}</h3>
                  <p className="text-gray-600">{image.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final o contáctanos */}
      <div id="contact-form">
        <ContactForm />
      </div>
    </div>
  );
};

export default PanelesPublicitarios;
