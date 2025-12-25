
import React from 'react';
import { Page } from '../App';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-8 h-8 bg-[#be202e] rounded flex items-center justify-center">
                <i className="fas fa-tooth text-white"></i>
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">CLOVE<span className="text-[#be202e]">DENTAL</span></span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              India's leading network of dental hospitals providing ethical and painless dental care since 2011. ISO 9001 certified.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#be202e] transition-colors"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#be202e] transition-colors"><i className="fab fa-instagram"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#be202e] transition-colors"><i className="fab fa-youtube"></i></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Navigation</h4>
            <ul className="space-y-4">
              <li><button onClick={() => onNavigate('home')} className="hover:text-red-400 transition-colors">Home</button></li>
              <li><button onClick={() => onNavigate('treatments')} className="hover:text-red-400 transition-colors">Treatments</button></li>
              <li><button onClick={() => onNavigate('locate')} className="hover:text-red-400 transition-colors">Locate Clinic</button></li>
              <li><button onClick={() => onNavigate('why-clove')} className="hover:text-red-400 transition-colors">Why Clove</button></li>
              <li><button onClick={() => onNavigate('offers')} className="hover:text-red-400 transition-colors">Latest Offers</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Key Treatments</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-red-400 transition-colors">Dental Implants</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors">Invisalign Aligners</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors">Orthodontic Braces</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors">Microscopic RCT</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors">Kids Dentistry</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Support</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex gap-3">
                <i className="fas fa-phone-alt text-red-500 mt-1"></i>
                <span>1800 120 0000 <br/><span className="text-xs">Toll-free (9 AM - 9 PM)</span></span>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-envelope text-red-500 mt-1"></i>
                <span>care@clovedental.in</span>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-map-marker-alt text-red-500 mt-1"></i>
                <span>Corporate Office, Block B, <br/>New Delhi - 110001</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2024 Clove Dental India. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">Medical Ethics</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
