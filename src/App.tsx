import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PanelesPublicitarios from './pages/PanelesPublicitarios';

const App: React.FC = () => {
  return (
    <Router>
      <div className="font-sans antialiased bg-gray-50 flex flex-col min-h-screen selection:bg-brand-500 selection:text-white pb-0">
        <Navbar />
        <main className="flex-grow flex flex-col items-center w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/paneles-publicitarios" element={<PanelesPublicitarios />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
