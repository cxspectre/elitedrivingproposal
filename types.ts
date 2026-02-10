import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
}

export interface Package {
  id: string;
  name: string;
  price: number;
  lessons: number;
  included: boolean;
  features: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  date: string;
  text: string;
  passed: boolean;
  city: string;
  image?: string;
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}