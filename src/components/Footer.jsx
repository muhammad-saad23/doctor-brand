import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Column 1: Clinic Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center font-bold text-slate-900 text-xl">A</div>
              <span className="font-bold text-2xl tracking-tight uppercase">Dr. Arsalan</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Behtareen orthopedic care aap ke kareeb. Hamara maqsad aap ko dard se nijaat dila kar aik sehat mand zindagi dena hai.
            </p>
          </div>

          {/* Column 2: Contact & Timings */}
          <div>
            <h4 className="text-gold-400 font-bold uppercase tracking-widest text-sm mb-6">Clinic Info</h4>
            <ul className="space-y-4 text-slate-300">
              <li className="flex items-start gap-3">
                <span className="text-gold-500">📍</span>
                <span>Fatima Jinnah Park (F-9 Park): A large urban park.  <br />Islamabad.</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-gold-500">📞</span>
                <span>0300-1234567</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-gold-500">⏰</span>
                <span>Mon — Sat: 5:00 PM - 9:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links & Location */}
          <div>
            <h4 className="text-gold-400 font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 text-slate-400 text-sm">
              <a href="#" className="hover:text-gold-500 transition-colors">Home</a>
              <a href="#" className="hover:text-gold-500 transition-colors">Symptoms</a>
              <a href="#" className="hover:text-gold-500 transition-colors">Experience</a>
              <a href="#" className="hover:text-gold-500 transition-colors">Reviews</a>
            </div>
            {/* Simple Map Placeholder */}
            {/* <div className="mt-6 w-full h-24 bg-slate-800 rounded-xl border border-slate-700 flex items-center justify-center text-slate-500 text-xs italic">
               Google Maps Location Placeholder
            </div> */}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2025 [Clinic Name] – WhatsApp Appointment System</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;