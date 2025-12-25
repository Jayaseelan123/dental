
import React from 'react';
import Hero from '../components/Hero';
import GeminiAssistant from '../components/GeminiAssistant';
import { Page } from '../App';

interface HomeViewProps {
  onNavigate: (page: Page) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  return (
    <div className="overflow-hidden">
      <Hero />
      
      {/* AI Specialist Section - High Engagement */}
      <section id="ai-assistant" className="py-32 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-64 h-64 bg-red-600 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[150px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-24 items-center">
            <div className="lg:w-1/2">
              <div className="inline-block bg-[#be202e]/20 text-[#be202e] px-5 py-2 rounded-full text-xs font-black mb-8 uppercase tracking-[0.2em] border border-[#be202e]/30">
                Future of Dentistry
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-white mb-10 leading-[1.1]">
                Diagnostic <br/>
                <span className="text-[#be202e]">AI Assistant</span>
              </h2>
              <p className="text-xl text-slate-400 mb-12 leading-relaxed font-medium">
                Our proprietary AI evaluates your symptoms in real-time, matching them against 12 years of clinical data to provide immediate guidance.
              </p>
              
              <div className="space-y-6 mb-12">
                {[
                  { icon: 'fa-microscope', text: 'Analyze X-ray findings verbally' },
                  { icon: 'fa-hand-holding-dollar', text: 'Instant treatment cost transparency' },
                  { icon: 'fa-user-check', text: 'Post-surgery recovery checklists' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-5 group cursor-default">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#be202e] group-hover:scale-110 group-hover:bg-[#be202e] group-hover:text-white transition-all duration-300">
                      <i className={`fas ${item.icon} text-xl`}></i>
                    </div>
                    <span className="text-lg text-slate-200 font-bold">{item.text}</span>
                  </div>
                ))}
              </div>
              
              <button 
                onClick={() => onNavigate('booking')}
                className="bg-white text-slate-900 px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-[#be202e] hover:text-white transition-all shadow-2xl hover:shadow-red-500/20 active:scale-95"
              >
                Book Clinical Evaluation
              </button>
            </div>
            
            <div className="lg:w-1/2 w-full max-w-lg relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#be202e] to-red-600 rounded-[2.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <GeminiAssistant />
            </div>
          </div>
        </div>
      </section>

      {/* Patient Journey - New Useful Content */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">Your Smile Journey</h2>
            <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto">Experience the Clove standard of care in 4 simple steps.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { step: '01', title: 'Consultation', desc: 'Comprehensive checkup with digital OPG X-ray diagnostic.' },
              { step: '02', title: 'Treatment Plan', desc: 'Transparent breakdown of procedures, costs, and timelines.' },
              { step: '03', title: 'Painless Care', desc: 'Treatment by specialists using high-precision technology.' },
              { step: '04', title: 'Life-long Care', desc: 'Regular follow-ups and lifetime warranty on implants.' }
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="text-8xl font-black text-slate-100 absolute -top-12 left-0 -z-10 group-hover:text-red-50 transition-colors">
                  {item.step}
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                <div className="h-1 w-0 bg-[#be202e] mt-6 group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Smile Gallery Placeholder - Visual Trust */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-12 md:p-24 rounded-[4rem] shadow-xl border border-slate-100">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div>
                  <h2 className="text-4xl font-black text-slate-900 mb-8 leading-tight">Seeing is Believing. <br/>Browse our Smile Gallery.</h2>
                  <p className="text-slate-500 text-lg mb-10 font-medium">Over 10,000 cases of successful Invisalign and Full Mouth Rehab performed this year.</p>
                  <button className="flex items-center gap-4 text-[#be202e] font-black uppercase tracking-widest text-sm hover:gap-6 transition-all">
                    View Real Results
                    <i className="fas fa-arrow-right"></i>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-6">
                      <img src="https://images.unsplash.com/photo-1594539829551-4569931c4626?auto=format&fit=crop&q=80&w=300" className="rounded-3xl shadow-lg transform -rotate-3 hover:rotate-0 transition-transform duration-500" alt="Result 1" />
                      <img src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=300" className="rounded-3xl shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-500" alt="Result 2" />
                   </div>
                   <div className="pt-12 space-y-6">
                      <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=300" className="rounded-3xl shadow-lg transform rotate-6 hover:rotate-0 transition-transform duration-500" alt="Result 3" />
                      <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=300" className="rounded-3xl shadow-lg transform -rotate-2 hover:rotate-0 transition-transform duration-500" alt="Result 4" />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-slate-400 font-bold text-sm uppercase tracking-widest mb-16">Accredited and Partnered With</h3>
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 grayscale opacity-40 hover:opacity-100 transition-opacity">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-8" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/1/1b/Apple_logo_grey.svg" alt="Apple" className="h-10" />
            <div className="text-2xl font-black tracking-tighter flex items-center gap-2">
               <i className="fas fa-tooth text-slate-800"></i>
               NABH
            </div>
            <div className="text-2xl font-black tracking-tighter flex items-center gap-2">
               <i className="fas fa-shield-check text-slate-800"></i>
               ISO 9001
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeView;
