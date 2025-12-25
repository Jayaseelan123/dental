
import React, { useState } from 'react';
import { MOCK_CLINICS, DENTAL_SERVICES } from '../constants';

type Step = 'clinic' | 'details' | 'confirm';

const BookingView: React.FC = () => {
  const [step, setStep] = useState<Step>('clinic');
  const [selectedClinic, setSelectedClinic] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: ''
  });

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'
  ];

  const handleClinicSelect = (id: string) => {
    setSelectedClinic(id);
    setStep('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirm');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderClinicStep = () => (
    <div className="animate-reveal">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-black text-slate-900 mb-4">Find Your Clinic</h2>
        <p className="text-slate-500 font-medium">Select a location to view available specialists and slots.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {MOCK_CLINICS.map((clinic, idx) => (
          <div 
            key={clinic.id}
            onClick={() => handleClinicSelect(clinic.id)}
            className={`group relative p-4 bg-white rounded-[2.5rem] border-2 cursor-pointer transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2 animate-reveal stagger-${(idx % 3) + 1} ${
              selectedClinic === clinic.id ? 'border-[#be202e] shadow-xl ring-4 ring-red-50' : 'border-slate-100'
            }`}
          >
            <div className="w-full h-48 bg-slate-100 rounded-[2rem] mb-6 overflow-hidden relative">
              <img src={clinic.image} alt={clinic.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm">
                <div className="flex items-center gap-1.5 text-[#be202e] text-xs font-black">
                   <i className="fas fa-star"></i>
                   {clinic.rating}
                </div>
              </div>
            </div>
            <div className="px-2">
              <h3 className="font-black text-slate-900 text-xl mb-2 group-hover:text-[#be202e] transition-colors">{clinic.name}</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-6">{clinic.city}</p>
              <div className="flex items-center justify-between">
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Available Today</span>
                 <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center group-hover:bg-[#be202e] transition-colors">
                    <i className="fas fa-arrow-right text-xs"></i>
                 </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDetailsStep = () => (
    <div className="max-w-4xl mx-auto animate-reveal">
      <div className="bg-white rounded-[4rem] p-10 md:p-20 shadow-2xl border border-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#be202e]/5 rounded-full -translate-y-16 translate-x-16"></div>
        
        <h2 className="text-4xl font-black text-slate-900 mb-4">Complete Your Booking</h2>
        <p className="text-slate-500 font-medium mb-12">Clinic: <span className="text-[#be202e] font-black uppercase tracking-tighter">{MOCK_CLINICS.find(c => c.id === selectedClinic)?.name}</span></p>
        
        <form onSubmit={handleFinalSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">Reason for Visit</label>
              <div className="relative group">
                <i className="fas fa-tooth absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#be202e] transition-colors"></i>
                <select 
                  required
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full bg-slate-50 border-none rounded-3xl pl-16 pr-8 py-5 text-sm font-bold focus:ring-4 focus:ring-red-50 outline-none transition-all appearance-none"
                >
                  <option value="">Choose Service</option>
                  {DENTAL_SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                </select>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">Preferred Date</label>
              <div className="relative group">
                <i className="fas fa-calendar-alt absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#be202e] transition-colors"></i>
                <input 
                  type="date" 
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full bg-slate-50 border-none rounded-3xl pl-16 pr-8 py-5 text-sm font-bold focus:ring-4 focus:ring-red-50 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">Select a Time Slot</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {timeSlots.map((time) => (
                <button
                  type="button"
                  key={time}
                  onClick={() => setFormData({...formData, time})}
                  className={`py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    formData.time === time 
                      ? 'bg-[#be202e] text-white shadow-xl shadow-red-100 scale-105' 
                      : 'bg-slate-50 text-slate-600 hover:bg-white hover:shadow-md hover:border-[#be202e]/30 border-2 border-transparent'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-slate-100">
             <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">Patient Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-50 border-none rounded-3xl px-8 py-5 text-sm font-bold focus:ring-4 focus:ring-red-50 outline-none transition-all"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">Mobile Number</label>
                <input 
                  type="tel" 
                  required
                  placeholder="+91"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-slate-50 border-none rounded-3xl px-8 py-5 text-sm font-bold focus:ring-4 focus:ring-red-50 outline-none transition-all"
                />
              </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 pt-10">
            <button 
              type="button"
              onClick={() => setStep('clinic')}
              className="flex-1 py-6 rounded-full font-black uppercase tracking-widest text-xs text-slate-400 hover:text-slate-900 transition-all border-2 border-slate-50 hover:bg-slate-50"
            >
              Change Clinic
            </button>
            <button 
              type="submit"
              className="flex-1 py-6 rounded-full font-black uppercase tracking-widest text-xs bg-[#be202e] text-white shadow-2xl hover:bg-[#a01b27] transition-all transform hover:-translate-y-1 active:scale-95"
            >
              Secure My Appointment
            </button>
          </div>
          
          <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
             <i className="fas fa-lock mr-2"></i> Your health data is protected with 256-bit encryption
          </p>
        </form>
      </div>
    </div>
  );

  const renderConfirmStep = () => (
    <div className="max-w-2xl mx-auto text-center animate-reveal">
      <div className="bg-white rounded-[5rem] p-16 md:p-24 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border border-slate-50">
        <div className="w-32 h-32 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-12 text-5xl shadow-inner border-2 border-green-100">
          <i className="fas fa-check animate-pulse"></i>
        </div>
        <h2 className="text-5xl font-black text-slate-900 mb-6">You're All Set!</h2>
        <p className="text-xl text-slate-500 font-medium mb-16 leading-relaxed">
          We've blocked your slot with our specialist at <br/>
          <span className="text-[#be202e] font-black uppercase tracking-tighter">{MOCK_CLINICS.find(c => c.id === selectedClinic)?.name}</span>.
        </p>
        
        <div className="bg-slate-50 rounded-[3rem] p-10 mb-16 space-y-6 text-left border border-slate-100 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-5">
              <i className="fas fa-id-card text-9xl"></i>
           </div>
           <div className="flex justify-between items-center border-b border-slate-200 pb-5">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Treatment Type</span>
              <span className="text-sm font-black text-slate-900">{selectedService}</span>
           </div>
           <div className="flex justify-between items-center border-b border-slate-200 pb-5">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Scheduled For</span>
              <div className="text-right">
                <div className="text-sm font-black text-slate-900">{formData.date}</div>
                <div className="text-[10px] font-bold text-[#be202e]">{formData.time}</div>
              </div>
           </div>
           <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Patient Record</span>
              <span className="text-sm font-black text-slate-900">{formData.name}</span>
           </div>
        </div>

        <button 
          onClick={() => window.location.reload()}
          className="w-full py-6 bg-slate-900 text-white rounded-full font-black uppercase tracking-widest text-xs shadow-xl hover:bg-black transition-all active:scale-95"
        >
          Return to Dashboard
        </button>
        
        <div className="mt-12 flex items-center justify-center gap-4">
           <div className="flex -space-x-3">
              {[1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                   <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Specialist" />
                </div>
              ))}
           </div>
           <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
             Our team is preparing for your visit
           </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-50/50 min-h-screen py-24 liquid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Progress Tracker - Enhanced */}
        {step !== 'confirm' && (
          <div className="flex justify-center mb-24">
            <div className="flex items-center gap-6">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg transition-all duration-500 shadow-lg ${step === 'clinic' ? 'bg-[#be202e] text-white shadow-red-200 rotate-12 scale-110' : 'bg-green-500 text-white shadow-green-100'}`}>
                {step === 'clinic' ? '1' : <i className="fas fa-check"></i>}
              </div>
              <div className={`h-1.5 w-20 rounded-full transition-all duration-1000 ${step === 'details' ? 'bg-green-500' : 'bg-slate-200'}`}></div>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg transition-all duration-500 shadow-lg ${step === 'details' ? 'bg-[#be202e] text-white shadow-red-200 rotate-12 scale-110' : 'bg-slate-200 text-slate-400 shadow-none'}`}>
                2
              </div>
            </div>
          </div>
        )}

        {step === 'clinic' && renderClinicStep()}
        {step === 'details' && renderDetailsStep()}
        {step === 'confirm' && renderConfirmStep()}

      </div>
    </div>
  );
};

export default BookingView;
