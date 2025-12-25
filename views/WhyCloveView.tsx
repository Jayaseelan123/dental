
import React from 'react';

const WhyCloveView: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Intro */}
      <section className="py-24 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-tight">
                Ethics First. <br/>
                <span className="text-[#be202e]">Quality Always.</span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                Clove Dental was founded on the principle of providing transparent and high-quality dental care to every Indian household. Today, we are the gold standard of dentistry in the subcontinent.
              </p>
              <div className="flex gap-12">
                <div>
                  <div className="text-4xl font-black text-slate-900 mb-1">12+</div>
                  <div className="text-xs font-bold text-[#be202e] uppercase tracking-widest">Years Experience</div>
                </div>
                <div className="h-12 w-[2px] bg-red-200"></div>
                <div>
                  <div className="text-4xl font-black text-slate-900 mb-1">500+</div>
                  <div className="text-xs font-bold text-[#be202e] uppercase tracking-widest">Global Awards</div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
               <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" alt="Clinical Excellence" className="rounded-[4rem] shadow-2xl border-8 border-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-slate-900 mb-4">The 4 Pillars of Clove Care</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { title: "Transparency", icon: "fa-search", desc: "No hidden costs. Every treatment plan is explained in detail with clear pricing provided upfront before we begin." },
              { title: "Sterilization", icon: "fa-shield-virus", desc: "We follow European standards of sterilization. Each instrument goes through a 4-step clinical autoclave process." },
              { title: "Technology", icon: "fa-microchip", desc: "From AI-assisted diagnostics to painless robotic surgeries, we use the latest technology for better patient outcomes." },
              { title: "Expertise", icon: "fa-user-tie", desc: "Our dentists undergo 100+ hours of training annually. We only hire specialists with a minimum of 5 years of post-grad experience." }
            ].map((pillar, i) => (
              <div key={i} className="flex gap-8 p-10 bg-slate-50 rounded-[3rem] border border-slate-100">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#be202e] shadow-md flex-shrink-0">
                  <i className={`fas ${pillar.icon} text-2xl`}></i>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4">{pillar.title}</h3>
                  <p className="text-slate-600 font-medium leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyCloveView;
