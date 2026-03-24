import React from 'react';
import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import Testimonials from '../components/Testimonials';
import ContactForm from '../components/ContactForm';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      <Hero />
      <Benefits />
      <Testimonials />
      <ContactForm />
    </div>
  );
};

export default Home;
