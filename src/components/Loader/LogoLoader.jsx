// components/Loader/LogoLoader.jsx
import React from 'react';

const LogoLoader = () => (
  <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-900">
    <div className="flex flex-col items-center animate-pulse">
      {/* Medical/Heartbeat Graphic */}
      <svg className="w-20 h-20 mb-4" viewBox="0 0 50 50" fill="none">
        <path d="M5 25h10l5-15 10 30 5-15h10" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <h2 className="text-white font-bold tracking-[0.2em] text-lg">DR. ARSALAN</h2>
      <div className="mt-2 w-24 h-1 bg-slate-800 rounded-full overflow-hidden">
        <div className="h-full bg-gold-500 w-1/2 animate-[loading_1.5s_infinite]"></div>
      </div>
    </div>
  </div>
);

export default LogoLoader;