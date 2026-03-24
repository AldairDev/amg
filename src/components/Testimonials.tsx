import React from 'react';
import type { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Laura Méndez',
    role: 'Fundadora, EcoBites',
    content: 'Gracias a las vallas en zonas estratégicas, nuestras ventas locales aumentaron un 40% en solo dos meses. El equipo de AMG entendió perfectamente a nuestra audiencia.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '2',
    name: 'Carlos Ruiz',
    role: 'CMO, TechNova',
    content: 'El nivel de servicio y la calidad de los espacios publicitarios es inigualable. Nuestra campaña de lanzamiento fue un éxito rotundo en la calle.',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '3',
    name: 'Sofía Castillo',
    role: 'CEO, StyleHub',
    content: 'AMG nos permitió posicionar nuestra marca frente a la competencia con pantallas digitales espectaculares. Una inversión totalmente recomendable.',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-brand-100/50" id="testimonials">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-gray-900 mb-16">
          Lo que dicen <span className="text-brand-800">nuestros clientes</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="bg-white p-8 rounded-2xl shadow-sm relative pt-12"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                <img 
                  src={testimonial.avatarUrl} 
                  alt={testimonial.name} 
                  className="w-16 h-16 rounded-full border-4 border-brand-50"
                  loading="lazy"
                />
              </div>
              <div className="text-center">
                <p className="text-gray-600 italic mb-6">"{testimonial.content}"</p>
                <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                <p className="text-sm text-brand-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
