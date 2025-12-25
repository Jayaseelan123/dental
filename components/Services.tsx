
import React from 'react';
import { DENTAL_SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="text-[#be202e] font-black uppercase tracking-[0.3em] text-sm mb-4">Our Specialties</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">World-Class Dental <br/>Care Solutions</h2>
          </div>
          <p className="text-slate-500 text-lg max-w-md font-medium">
            From preventive oral hygiene to complex specialized surgeries, we deliver excellence through our 1000+ expert specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DENTAL_SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group p-10 rounded-[2.5rem] border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-3 transition-all duration-500 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-white shadow-sm rounded-3xl flex items-center justify-center mb-8 group-hover:bg-[#be202e] group-hover:shadow-red-100 transition-all duration-500 transform group-hover:rotate-6">
                <i className={`fas ${service.icon} text-[#be202e] text-3xl group-hover:text-white transition-colors`}></i>
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-4 group-hover:text-[#be202e] transition-colors">{service.title}</h3>
              <p className="text-slate-500 text-sm font-medium mb-8 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-auto">
                <a 
                  href={service.link} 
                  className="inline-flex items-center gap-2 text-[#be202e] font-black text-xs uppercase tracking-widest border-b-2 border-transparent hover:border-[#be202e] transition-all"
                >
                  LEARN MORE
                  <i className="fas fa-arrow-right text-[10px]"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 p-12 bg-slate-900 rounded-[3rem] text-center">
           <h3 className="text-white text-2xl font-black mb-6">Can't find what you're looking for?</h3>
           <p className="text-slate-400 mb-10 max-w-xl mx-auto">Our specialists cover 10+ dental fields including Oral Medicine, Periodontics, and Prosthodontics.</p>
           <button className="bg-[#be202e] text-white px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-[#a01b27] transition-all">
             View All 50+ Treatments
           </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
