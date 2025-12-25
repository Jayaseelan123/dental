
import React from 'react';
import { DENTAL_SERVICES } from '../constants';

const TreatmentsView: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-slate-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">World-Class Treatments</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            From preventive oral hygiene to complex specialized surgeries, we deliver excellence through our 1000+ expert specialists.
          </p>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {DENTAL_SERVICES.map((service) => (
              <div key={service.id} className="bg-slate-50 rounded-[3rem] p-12 border border-slate-100 hover:bg-white hover:shadow-2xl transition-all group">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-[#be202e] transition-colors">
                  <i className={`fas ${service.icon} text-[#be202e] text-3xl group-hover:text-white`}></i>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">{service.description}</p>
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
                    <i className="fas fa-check text-green-500"></i>
                    Painless Technology
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
                    <i className="fas fa-check text-green-500"></i>
                    Certified Specialists
                  </div>
                </div>
                <button className="w-full py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-[#be202e] transition-colors">
                  View Case Studies
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs / Useful Content */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-black text-slate-900 mb-12 text-center">Common Dental Questions</h2>
          <div className="space-y-6">
            {[
              { q: "How often should I visit a dentist?", a: "For most people, a routine checkup and scaling every 6 months is recommended to prevent plaque buildup and identify cavities early." },
              { q: "Are dental implants better than dentures?", a: "Implants are permanent and function like natural teeth, preventing bone loss. Dentures are removable and may shift. Implants are generally preferred for comfort and long-term health." },
              { q: "Is root canal treatment painful?", a: "At Clove, we use advanced 'Painless RCT' technology. Most patients feel no more discomfort than they would during a regular filling." }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h4 className="text-lg font-black text-slate-800 mb-3 flex gap-3">
                  <span className="text-[#be202e]">Q.</span>
                  {faq.q}
                </h4>
                <p className="text-slate-600 leading-relaxed pl-8">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TreatmentsView;
