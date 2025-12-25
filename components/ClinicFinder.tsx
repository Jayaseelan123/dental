
import React, { useState } from 'react';
import { MOCK_CLINICS } from '../constants';

const ClinicFinder: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClinics = MOCK_CLINICS.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="lg:w-1/3">
            <h2 className="text-4xl font-bold mb-6">Find Your Nearest Clinic</h2>
            <p className="text-slate-600 mb-8">
              We have clinics at every corner of your city. Use your location or search by area to find us.
            </p>
            <div className="relative mb-8">
              <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
              <input 
                type="text" 
                placeholder="Search by city or area..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-teal-500 outline-none shadow-sm"
              />
            </div>
            <button className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-colors">
              <i className="fas fa-location-arrow"></i>
              Use My Current Location
            </button>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {filteredClinics.map((clinic) => (
              <div key={clinic.id} className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-100 hover:shadow-xl transition-shadow flex flex-col">
                <img src={clinic.image} alt={clinic.name} className="h-48 w-full object-cover" />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-slate-900">{clinic.name}</h3>
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold">
                      <i className="fas fa-star mr-1"></i>{clinic.rating}
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm mb-4">
                    <i className="fas fa-map-marker-alt text-teal-600 mr-2"></i>
                    {clinic.address}, {clinic.city}
                  </p>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-teal-50 text-teal-700 py-3 rounded-xl font-bold text-sm hover:bg-teal-100 transition-colors">
                      Call Clinic
                    </button>
                    <button className="flex-1 bg-teal-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-teal-700 transition-colors">
                      Get Direction
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClinicFinder;
