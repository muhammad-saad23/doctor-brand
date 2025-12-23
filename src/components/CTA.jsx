import React from 'react';

const CTA = () => {
  return (
    <section className="relative py-20 px-6 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 bg-slate-900">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
      </div>

      <div className="relative container mx-auto max-w-4xl text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Dard ko mazeed nazar-andaz mat karen. <br />
          <span className="text-gold-400">Aaj hi behtar mehsoos karen.</span>
        </h2>
        
        <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
          Hazaro mareezo ki tarah aap bhi aik pur-sukoon zindagi guzar sakte hain. 
          Hamari team aap ki madad ke liye tayyar hai.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* Main WhatsApp Button */}
          <a 
            href="https://wa.me/923001234567" 
            className="group w-full sm:w-auto flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all hover:scale-105 shadow-xl shadow-green-900/20"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.888 11.888-11.888 3.176 0 6.161 1.237 8.404 3.481s3.481 5.228 3.481 8.404c0 6.556-5.332 11.888-11.888 11.888-2.013 0-3.987-.511-5.741-1.481l-6.243 1.705z"/>
            </svg>
            WhatsApp Appointment
          </a>

          {/* Direct Call Button */}
          <a 
            href="tel:+923001234567" 
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white hover:bg-slate-100 text-slate-900 px-10 py-5 rounded-2xl font-bold text-xl transition-all border-2 border-transparent"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call Clinic Now
          </a>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-slate-500 text-sm font-medium">
          <div className="flex items-center gap-2">
            <span className="text-gold-500 font-bold underline">✓</span> No Consultation Fee Resistance
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gold-500 font-bold underline">✓</span> Professional Staff
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gold-500 font-bold underline">✓</span> Modern Equipment
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;