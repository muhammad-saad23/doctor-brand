// components/Hero.jsx
const Hero = () => {
    return (
      <section className="relative py-16 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-3/5 z-10">
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
            Trusted Orthopedic Clinic in Islamabad
          </h1>
          <p className="mt-6 text-xl text-slate-300 font-light max-w-xl">
            Joint pain, knee problems aur movement issues ka professional aur kamyaab treatment.
          </p>
          
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="https://wa.me/923001234567" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-3 transition-all shadow-lg shadow-green-900/20">
              <span>Book Appointment on WhatsApp</span>
            </a>
            <a href="tel:+923001234567" className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-slate-100 transition-all border border-slate-200">
              Call Clinic Now
            </a>
          </div>
        </div>

        <div className="lg:w-2/5 relative">
          {/* Collage Style for Trust */}
          <div className="relative grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden border-4 border-slate-800 rotate-[-2deg] shadow-2xl">
              <img src="https://via.placeholder.com/300x400?text=Doctor+Image" alt="Doctor" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border-4 border-slate-800 rotate-[3deg] mt-8 shadow-2xl">
              <img src="https://via.placeholder.com/300x400?text=Clinic+Photo" alt="Clinic" className="w-full h-full object-cover" />
            </div>
            {/* 30-sec WhatsApp Intro Style Badge */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/20">
               <span className="text-xs font-bold uppercase tracking-widest px-4">Doctor's Video Message</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    );
  };
  export default Hero;