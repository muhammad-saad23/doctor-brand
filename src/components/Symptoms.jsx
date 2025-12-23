// components/Symptoms.jsx
const Symptoms = () => {
  const points = [
    "Ghutno ya joints me dard",
    "Chalne phirne me mushkil",
    "Purana dard jo theek nahi ho raha",
    "Surgery se pehle second opinion"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-10">Kab Doctor ko dikhana chahiye?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map((p, i) => (
            <div key={i} className="p-6 bg-slate-50 rounded-2xl border-b-4 border-gold-500 hover:bg-slate-100 transition-all">
              <p className="text-lg font-medium text-slate-800">{p}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <button className="text-green-600 font-bold flex items-center gap-2 mx-auto hover:underline">
            WhatsApp per apna masla batayen →
          </button>
        </div>
      </div>
    </section>
  );
};
export default Symptoms;