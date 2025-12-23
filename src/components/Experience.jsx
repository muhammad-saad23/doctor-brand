// components/Experience.jsx
const Experience = () => (
    <section className="py-16 bg-slate-900 text-white">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
        <div>
          <h3 className="text-4xl font-bold text-gold-400">MBBS, FCPS</h3>
          <p className="text-slate-400 mt-2 text-sm uppercase tracking-widest">Qualifications</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-gold-400">Orthopedic Specialist</h3>
          <p className="text-slate-400 mt-2 text-sm uppercase tracking-widest">Specialization</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-gold-400">10+ Years</h3>
          <p className="text-slate-400 mt-2 text-sm uppercase tracking-widest">Clinical Experience</p>
        </div>
      </div>
    </section>
  );
  
  // components/Reviews.jsx
  const Reviews = () => (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">Patient Stories</h2>
        <p className="text-center text-slate-500 mb-12 italic">Google Reviews se verified feedback</p>
        <div className="grid md:grid-cols-3 gap-8">
          {[ {n: "Ali Raza", t: "Doctor ne bohat achi tarah checkup kia, pain me fori araam aya."},
             {n: "Ahmed Khan", t: "Very professional and neat clinic. Highly recommended."},
             {n: "Fatima Noor", t: "Best orthopedic in this area. Staff behavior is also very good."}
          ].map((r, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="text-gold-500 mb-2">★★★★★</div>
              <p className="text-slate-700 leading-relaxed mb-4">"{r.t}"</p>
              <p className="font-bold text-slate-900">— {r.n}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
  export default Experience;