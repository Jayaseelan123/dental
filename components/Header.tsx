
import React, { useState } from 'react';
import { Page } from '../App';

interface HeaderProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks: { label: string; value: Page }[] = [
    { label: 'TREATMENTS', value: 'treatments' },
    { label: 'LOCATE CLINIC', value: 'locate' },
    { label: 'WHY CLOVE', value: 'why-clove' },
    { label: 'OFFERS', value: 'offers' },
  ];

  const handleNav = (page: Page) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-slate-900 text-white text-[10px] md:text-xs py-1 px-4 text-center font-medium tracking-widest uppercase">
        <span className="opacity-70">India's Largest & Most Trusted Dental Chain | </span>
        <span className="text-red-400">500+ NABH Accredited Clinics</span>
      </div>
      <nav className="glass-effect border-b border-slate-200 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div 
              className="flex items-center gap-3 cursor-pointer" 
              onClick={() => handleNav('home')}
            >
              <div className="w-12 h-12 bg-[#be202e] rounded-xl flex items-center justify-center shadow-lg transform rotate-3">
                <i className="fas fa-tooth text-white text-2xl"></i>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-slate-800 leading-none">CLOVE</span>
                <span className="text-xs font-bold text-[#be202e] tracking-[0.2em]">DENTAL</span>
              </div>
            </div>

            <div className="hidden lg:flex space-x-10 items-center">
              {navLinks.map((link) => (
                <button
                  key={link.value}
                  onClick={() => handleNav(link.value)}
                  className={`font-semibold transition-colors text-sm uppercase tracking-wider border-b-2 py-1 ${
                    currentPage === link.value 
                      ? 'text-[#be202e] border-[#be202e]' 
                      : 'text-slate-700 border-transparent hover:text-[#be202e]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
              <div className="flex items-center gap-2 text-[#be202e] font-extrabold mr-4">
                <i className="fas fa-phone-alt"></i>
                <span>1800 120 0000</span>
              </div>
              <button 
                onClick={() => handleNav('booking')}
                className="bg-[#be202e] hover:bg-[#a01b27] text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg hover:shadow-red-200 hover:-translate-y-0.5 uppercase text-xs tracking-wider"
              >
                Book Now
              </button>
            </div>

            <div className="lg:hidden flex items-center gap-4">
               <a href="tel:18001200000" className="text-[#be202e] p-2">
                <i className="fas fa-phone-alt text-xl"></i>
              </a>
              <button onClick={() => setIsOpen(!isOpen)} className="text-slate-800 p-2">
                <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 p-6 space-y-6">
            <div className="grid grid-cols-1 gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.value}
                  onClick={() => handleNav(link.value)}
                  className={`block text-left font-bold p-4 rounded-xl ${
                    currentPage === link.value ? 'bg-red-50 text-[#be202e]' : 'bg-slate-50 text-slate-800'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
            <button 
              onClick={() => handleNav('booking')}
              className="w-full bg-[#be202e] text-white px-6 py-4 rounded-xl font-black uppercase tracking-widest shadow-xl"
            >
              Book Appointment
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
