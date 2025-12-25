
import React from 'react';

const OffersView: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-[#be202e] py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block bg-white/20 px-4 py-2 rounded-full text-xs font-bold mb-6 uppercase tracking-widest border border-white/30">
            Exclusive Deals
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-8">Smile More, Pay Less</h1>
          <p className="text-xl text-red-100 max-w-2xl mx-auto leading-relaxed">
            Premium dental care should be accessible. Explore our ongoing discounts and corporate health plans.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Offer 1 */}
            <div className="bg-white rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 flex flex-col md:flex-row">
              <div className="md:w-1/2 p-12 bg-red-50 flex flex-col justify-center items-center text-center">
                <div className="text-6xl font-black text-[#be202e] mb-2">FREE</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Consultation</div>
              </div>
              <div className="md:w-1/2 p-12 flex flex-col justify-center">
                <h3 className="text-2xl font-black text-slate-900 mb-4">First Time Visit</h3>
                <p className="text-slate-600 mb-8 text-sm leading-relaxed">Get your first checkup and digital X-ray absolutely free. Valid for new patients only.</p>
                <button className="py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-[#be202e] transition-colors">
                  Claim Offer
                </button>
              </div>
            </div>

            {/* Offer 2 */}
            <div className="bg-white rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 flex flex-col md:flex-row">
              <div className="md:w-1/2 p-12 bg-slate-900 flex flex-col justify-center items-center text-center text-white">
                <div className="text-6xl font-black text-red-400 mb-2">20%</div>
                <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Off Implants</div>
              </div>
              <div className="md:w-1/2 p-12 flex flex-col justify-center">
                <h3 className="text-2xl font-black text-slate-900 mb-4">Senior Citizen Special</h3>
                <p className="text-slate-600 mb-8 text-sm leading-relaxed">Extra care for our seniors. 20% flat discount on implants and full mouth rehabilitation.</p>
                <button className="py-4 bg-[#be202e] text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-slate-900 transition-colors">
                  Claim Offer
                </button>
              </div>
            </div>
          </div>

          <div className="mt-20 bg-white p-16 rounded-[4rem] shadow-2xl border border-slate-100 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-1/3 h-full bg-[#be202e] opacity-5 -skew-x-12 translate-x-10"></div>
             <div className="flex flex-col lg:flex-row items-center gap-16 relative z-10">
                <div className="lg:w-2/3">
                  <h2 className="text-4xl font-black text-slate-900 mb-6 italic">Clove Smile Plan</h2>
                  <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
                    The most comprehensive family dental insurance. Covers 2 checkups, 2 scalings, and 15% discount on all procedures for just <span className="text-[#be202e] font-black">₹999/year.</span>
                  </p>
                  <ul className="space-y-4 mb-10">
                    <li className="flex items-center gap-3 text-slate-700 font-bold"><i className="fas fa-check text-green-500"></i> Covers up to 4 family members</li>
                    <li className="flex items-center gap-3 text-slate-700 font-bold"><i className="fas fa-check text-green-500"></i> Priority booking at any clinic</li>
                  </ul>
                  <button className="bg-[#be202e] text-white px-10 py-5 rounded-full font-black uppercase tracking-widest shadow-xl hover:-translate-y-1 transition-all">
                    Subscribe Now
                  </button>
                </div>
                <div className="lg:w-1/3">
                  <div className="w-full h-64 bg-slate-100 rounded-[3rem] border border-dashed border-slate-300 flex items-center justify-center">
                     <i className="fas fa-credit-card text-7xl text-slate-300"></i>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OffersView;
