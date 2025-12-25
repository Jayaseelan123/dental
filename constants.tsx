
import { DentalService, Clinic } from './types';

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: '1',
    title: 'Dental Implants',
    description: 'Lifetime solution for missing teeth with Swiss and German technologies.',
    icon: 'fa-tooth',
    link: '#implants'
  },
  {
    id: '2',
    title: 'Invisalign & Clear Aligners',
    description: 'The world\'s most advanced clear aligner system for a perfect smile.',
    icon: 'fa-teeth-open',
    link: '#invisalign'
  },
  {
    id: '3',
    title: 'Painless Root Canal',
    description: 'Microscopic endodontics for precise, single-sitting painless treatments.',
    icon: 'fa-microscope',
    link: '#rct'
  },
  {
    id: '4',
    title: 'Smile Makeover',
    description: 'Veneers, laminates, and teeth whitening for a celebrity-grade smile.',
    icon: 'fa-wand-sparkles',
    link: '#smile'
  },
  {
    id: '5',
    title: 'Kid\'s Dentistry',
    description: 'Specialized pedodontists creating a fear-free experience for children.',
    icon: 'fa-child-reaching',
    link: '#kids'
  },
  {
    id: '6',
    title: 'Braces & Orthodontics',
    description: 'Metal, ceramic, and lingual braces to align your teeth perfectly.',
    icon: 'fa-teeth',
    link: '#braces'
  },
  {
    id: '7',
    title: 'Wisdom Tooth Removal',
    description: 'Expert oral surgeons for safe and efficient extraction of impacted teeth.',
    icon: 'fa-user-nurse',
    link: '#wisdom'
  },
  {
    id: '8',
    title: 'General Dentistry',
    description: 'Scaling, polishing, and regular checkups to maintain oral hygiene.',
    icon: 'fa-notes-medical',
    link: '#general'
  }
];

export const MOCK_CLINICS: Clinic[] = [
  {
    id: 'c1',
    name: 'Clove Dental - Connaught Place',
    address: 'E-Block, 2nd Floor, Inner Circle',
    city: 'Delhi',
    phone: '+91 11 4356 7890',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'c2',
    name: 'Clove Dental - Bandra West',
    address: 'Linking Road, Near Shoppers Stop',
    city: 'Mumbai',
    phone: '+91 22 6745 1234',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'c3',
    name: 'Clove Dental - Indiranagar',
    address: '100 Ft Road, Above Starbucks',
    city: 'Bangalore',
    phone: '+91 80 2520 9876',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'c4',
    name: 'Clove Dental - Jubilee Hills',
    address: 'Road No. 36, Near Metro Pillar 12',
    city: 'Hyderabad',
    phone: '+91 40 6678 4321',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&q=80&w=400'
  }
];
