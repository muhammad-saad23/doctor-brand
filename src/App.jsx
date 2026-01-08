// App.jsx
import React, { useState, useEffect } from 'react';
import LogoLoader from './components/Loader/LogoLoader';
import Hero from './components/Hero';
import Symptoms from './components/Symptoms';
import Experience from './components/Experience';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ClinicChatbot from './components/ClinicChatbot';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 2-second loader for premium branding feel
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <LogoLoader />;

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-gold-200">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 py-4 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center font-bold text-slate-900">A</div>
            <span className="text-white font-bold tracking-tight text-xl uppercase">Dr. Arsalan</span>
          </div>
          <a 
            href="https://wa.me/923001234567" 
            className="hidden md:block bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg text-sm font-bold transition-all"
          >
            WhatsApp Appointment
          </a>
        </div>
      </nav>

      <main>
        {/* 1. Hero Section (Ego-free, Location based) */}
        <Hero />

        {/* 2. Experience Stats (Simple & Direct) */}
        <Experience />

        {/* 3. Symptoms Section (Desi Language) */}
        <Symptoms />

        {/* Mid-Page WhatsApp CTA */}
        <div className="bg-slate-50 py-10 text-center border-y border-slate-200">
            <p className="text-slate-600 mb-4 font-medium italic">Kya aap ko chalne me takleef hoti hai?</p>
            <a href="https://wa.me/923001234567" className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform shadow-lg">
                Abhi WhatsApp Per Mashwara Karen
            </a>
        </div>

        {/* 4. Patient Reviews (Local Names) */}
        <Reviews />

        {/* 5. Final Call to Action */}
        <section className="bg-slate-900 py-20 px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Dard ko mazeed nazar-andaz mat karen.</h2>
            <p className="text-slate-400 mb-10 text-lg">Hamaari clinic me jadeed tareen machine aur behtareen staff aap ki khidmat ke liye maujood hai.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="https://wa.me/923001234567" className="bg-green-600 text-white px-10 py-4 rounded-xl font-bold text-lg">WhatsApp Appointment</a>
                <a href="tel:+923001234567" className="bg-gold-500 text-slate-900 px-10 py-4 rounded-xl font-bold text-lg">Call Clinic Now</a>
            </div>
          </div>
        </section>
      </main>

      {/* 6. Footer & Fixed Elements */}
      <Footer />
      <ClinicChatbot />
      {/* <FloatingWhatsApp /> */}
    </div>
  );
}

export default App;
