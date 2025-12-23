import React from 'react';

const reviews = [
  {
    id: 1,
    name: "Ali Raza",
    date: "2 weeks ago",
    comment: "Ghutno ke dard ke liye Dr. Sahab se rujoo kiya. Bohat achi tarah checkup kiya aur ab chalne phirne me kafi behtari hai.",
    initials: "AR",
    color: "bg-blue-600"
  },
  {
    id: 2,
    name: "Ahmed Khan",
    date: "1 month ago",
    comment: "Very professional clinic environment. Staff is cooperative and the doctor explains the issue very clearly. Best in the area.",
    initials: "AK",
    color: "bg-green-600"
  },
  {
    id: 3,
    name: "Fatima Noor",
    date: "3 months ago",
    comment: "Main ne surgery se pehle second opinion liya tha. Doctor ki di hui medicine se kafi relief mila aur surgery ki zaroorat nahi pari.",
    initials: "FN",
    color: "bg-purple-600"
  }
];

const Reviews = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Patient Stories</h2>
          <div className="flex items-center justify-center gap-2 mt-4 text-slate-600 font-medium">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" 
              alt="Google" 
              className="w-5" 
            />
            <span>Google Reviews se verified feedback</span>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div 
              key={rev.id} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg transition-shadow duration-300 relative"
            >
              {/* Rating Stars */}
              <div className="flex text-gold-500 mb-4 text-sm">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>

              {/* Review Text */}
              <p className="text-slate-700 leading-relaxed mb-8 italic">
                "{rev.comment}"
              </p>

              {/* Patient Info */}
              <div className="flex items-center gap-4 mt-auto border-t border-slate-100 pt-6">
                <div className={`${rev.color} w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg`}>
                  {rev.initials}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{rev.name}</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">{rev.date}</p>
                </div>
              </div>

              {/* Verified Badge Icon */}
              <div className="absolute top-8 right-8 text-blue-500 opacity-20">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA for trust */}
        <div className="mt-12 text-center">
          <a 
            href="#" 
            className="text-slate-900 font-bold border-b-2 border-gold-500 hover:text-gold-600 transition-colors inline-block"
          >
            Tamam reviews dekhen (500+)
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;