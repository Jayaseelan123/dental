
export interface Clinic {
  id: string;
  name: string;
  address: string;
  city: string;
  distance?: number;
  phone: string;
  rating: number;
  image: string;
}

export interface DentalService {
  id: string;
  title: string;
  description: string;
  icon: string;
  link: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export enum TreatmentType {
  IMPLANTS = 'Dental Implants',
  BRACES = 'Braces & Invisalign',
  ROOT_CANAL = 'Root Canal Treatment',
  COSMETIC = 'Cosmetic Dentistry',
  KIDS = 'Kids Dentistry',
  CLEANING = 'Cleaning & Whitening'
}
