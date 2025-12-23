// components/FloatingWhatsApp.jsx
const FloatingWhatsApp = () => (
    <a 
      href="https://wa.me/923001234567" 
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
    >
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.888 11.888-11.888 3.176 0 6.161 1.237 8.404 3.481s3.481 5.228 3.481 8.404c0 6.556-5.332 11.888-11.888 11.888-2.013 0-3.987-.511-5.741-1.481l-6.243 1.705z..."></path>
      </svg>
    </a>
  );
  
  // Footer.jsx
  const Footer = () => (
    <footer className="bg-slate-900 text-white py-12 px-6 border-t border-slate-800">
      <div className="container mx-auto grid md:grid-cols-2 gap-10">
        <div>
          <h3 className="text-2xl font-bold mb-4">[Clinic Name]</h3>
          <p className="text-slate-400">123 Medical Plaza, Block 4, Gulshan-e-Iqbal, Karachi.</p>
          <p className="mt-2 text-slate-400">Phone: +92 300 1234567</p>
        </div>
        <div className="md:text-right">
          <h4 className="font-bold mb-4 tracking-widest uppercase text-sm text-gold-400">Appointments</h4>
          <p className="text-xl mb-4 font-mono font-bold">WhatsApp: 0300-1234567</p>
          <p className="text-slate-500 text-xs">© 2025 [Clinic Name] – WhatsApp Appointment System</p>
        </div>
      </div>
    </footer>
  );
  export default FloatingWhatsApp;