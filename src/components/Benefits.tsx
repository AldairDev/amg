import React from 'react';
import type { Benefit } from '../types';

const benefits: Benefit[] = [
  {
    id: '1',
    title: 'Visibilidad Estratégica',
    description: 'Ubicaciones clave en zonas de alto tránsito para asegurar que tu marca sea vista por miles diariamente.',
    icon: '🎯',
  },
  {
    id: '2',
    title: 'Impacto Garantizado',
    description: 'Formatos de gran tamaño y diseños vibrantes que capturan la atención instantáneamente en el entorno urbano.',
    icon: '⚡',
  },
  {
    id: '3',
    title: 'Alta Frecuencia',
    description: 'Exposición repetitiva que refuerza el recuerdo de marca y genera confianza en tu público objetivo.',
    icon: '🔁',
  },
];

const Benefits: React.FC = () => {
  return (
    <section className="py-20 bg-brand-50" id="benefits">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            ¿Por qué elegir <span className="text-brand-700">AMG Publicidad</span>?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Impulsa tu negocio con soluciones out-of-home diseñadas para marcas que quieren destacar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div 
              key={benefit.id} 
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-brand-100 group"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">
                {benefit.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-800">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
