
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden liquid-bg min-h-[90vh] flex items-center">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#be202e]/5 -skew-x-12 transform translate-x-24"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-3/5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white px-5 py-2 rounded-full text-[#be202e] text-xs font-black mb-8 border border-red-100 uppercase tracking-widest shadow-xl animate-reveal stagger-1">
              <span className="flex h-3 w-3 rounded-full bg-[#be202e] animate-pulse"></span>
              India's Digital Dental Pioneer
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 leading-[1] animate-reveal stagger-2">
              Modern Smiles. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#be202e] to-red-400">Painless Care.</span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium animate-reveal stagger-3">
              Experience clinical excellence with AI-powered diagnostics and India's most trusted network of 500+ dental hospitals.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start animate-reveal stagger-3">
              <button className="bg-[#be202e] text-white px-12 py-6 rounded-full text-lg font-black hover:bg-[#a01b27] transition-all flex items-center justify-center gap-4 shadow-[0_20px_40px_-10px_rgba(190,32,46,0.3)] hover:scale-105 group active:scale-95">
                START FREE CONSULTATION
                <i className="fas fa-chevron-right group-hover:translate-x-1 transition-transform"></i>
              </button>
              <button className="bg-white text-slate-800 border-2 border-slate-100 px-12 py-6 rounded-full text-lg font-black hover:bg-slate-50 transition-all shadow-md active:scale-95">
                FIND CLINIC
              </button>
            </div>
            
            <div className="mt-20 grid grid-cols-3 gap-8 opacity-60 animate-reveal stagger-3">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-black text-slate-900">500+</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Clinics</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-black text-slate-900">12+</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Years</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-black text-slate-900">1M+</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Smiles</div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-2/5 relative animate-float">
            <div className="absolute -inset-10 bg-gradient-to-tr from-[#be202e]/20 to-transparent rounded-full blur-3xl -z-10 animate-pulse"></div>
            <div className="relative group">
               <div className="absolute -inset-1 bg-gradient-to-r from-[#be202e] to-red-400 rounded-[3.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
               <div className="relative bg-white p-4 rounded-[3.5rem] shadow-2xl border border-white">
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800" 
                  alt="Modern Dental Operatory" 
                  className="rounded-[3rem] w-full h-[550px] object-cover"
                />
                
                {/* Floating Stats UI */}
                <div className="absolute -right-8 top-1/4 bg-white p-5 rounded-3xl shadow-2xl border border-slate-50 animate-float" style={{animationDelay: '1s'}}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                      <i className="fas fa-check-circle"></i>
                    </div>
                    <div>
                      <div className="text-xs font-black text-slate-800">100% STERILE</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase">Gold Standard</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -left-8 bottom-1/4 bg-slate-900 p-5 rounded-3xl shadow-2xl animate-float" style={{animationDelay: '2s'}}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#be202e] rounded-full flex items-center justify-center text-white">
                      <i className="fas fa-shield-heart"></i>
                    </div>
                    <div>
                      <div className="text-xs font-black text-white">PAINLESS RCT</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase">Laser Assisted</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
