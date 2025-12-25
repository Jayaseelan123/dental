
import React, { useState } from 'react';
import { MOCK_CLINICS } from '../constants';

const LocateView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClinics = MOCK_CLINICS.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-white py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-black text-slate-900 mb-6">Find a Clinic Near You</h1>
          <p className="text-slate-500 max-w-xl mx-auto mb-12">
            With 500+ clinics across India, your perfect smile is never far away.
          </p>
          <div className="max-w-2xl mx-auto relative">
            <i className="fas fa-search absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 text-xl"></i>
            <input 
              type="text" 
              placeholder="Enter your city or area (e.g., Delhi, Mumbai...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-8 py-6 rounded-full border-2 border-slate-100 focus:border-[#be202e] outline-none shadow-xl text-lg transition-all"
            />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* List */}
            <div className="lg:col-span-1 space-y-6 max-h-[800px] overflow-y-auto pr-4 custom-scrollbar">
              {filteredClinics.map((clinic) => (
                <div key={clinic.id} className="bg-white p-6 rounded-[2rem] border border-slate-200 hover:border-[#be202e] transition-all cursor-pointer group shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-black text-slate-800 text-lg group-hover:text-[#be202e]">{clinic.name}</h3>
                    <div className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-xs font-bold">
                      <i className="fas fa-star mr-1"></i>{clinic.rating}
                    </div>
                  </div>
                  <p className="text-slate-500 text-sm mb-6 flex gap-2">
                    <i className="fas fa-map-marker-alt text-[#be202e] mt-1"></i>
                    {clinic.address}, {clinic.city}
                  </p>
                  <div className="flex gap-2">
                    <a href={`tel:${clinic.phone}`} className="flex-1 text-center py-3 bg-slate-50 text-slate-800 rounded-xl text-xs font-bold hover:bg-slate-100 uppercase tracking-widest">
                      Call Now
                    </a>
                    <button className="flex-1 py-3 bg-[#be202e] text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#a01b27]">
                      Directions
                    </button>
                  </div>
                </div>
              ))}
              {filteredClinics.length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
                  <i className="fas fa-search text-slate-300 text-5xl mb-4"></i>
                  <p className="text-slate-400 font-bold">No clinics found in this area.</p>
                </div>
              )}
            </div>

            {/* Map Placeholder */}
            <div className="lg:col-span-2 bg-slate-200 rounded-[3rem] h-[600px] lg:h-[800px] relative overflow-hidden shadow-inner border border-slate-300">
              <div className="absolute inset-0 flex items-center justify-center bg-slate-200">
                <div className="text-center opacity-30">
                  <i className="fas fa-map-marked-alt text-9xl mb-4"></i>
                  <p className="text-2xl font-black">Interactive Map Coming Soon</p>
                </div>
              </div>
              {/* Decorative pointers */}
              <div className="absolute top-1/4 left-1/3 w-12 h-12 bg-[#be202e] rounded-full border-4 border-white shadow-2xl animate-bounce flex items-center justify-center">
                <i className="fas fa-tooth text-white text-sm"></i>
              </div>
              <div className="absolute top-2/3 left-1/2 w-12 h-12 bg-[#be202e] rounded-full border-4 border-white shadow-2xl animate-pulse flex items-center justify-center">
                <i className="fas fa-tooth text-white text-sm"></i>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LocateView;
