import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-brand-900 text-white min-h-[80vh] flex items-center justify-center overflow-hidden w-full">
      {/* Background Graphic/Placeholder */}
      <div 
        className="absolute inset-0 z-0 opacity-30 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1555212697-194d092e3b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")' }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-transparent to-brand-900/50 z-0"></div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-fade-in-up">
          Domina el espacio urbano con <span className="text-brand-300">Impacto Visual</span>
        </h1>
        <p className="text-xl md:text-2xl text-brand-100 mb-10 max-w-2xl mx-auto opacity-90">
          Cobertura geográfica amplia y alta frecuencia para que las marcas emprendedoras conecten con su audiencia donde más importa.
        </p>
        <button 
          onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-brand-50 text-brand-900 font-bold text-lg px-8 py-4 rounded-full hover:bg-white hover:scale-105 transition-all duration-300 shadow-xl"
        >
          Inicia tu Campaña Hoy
        </button>
      </div>
    </section>
  );
};

export default Hero;
