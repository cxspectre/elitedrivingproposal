import { Car, Clock, BookOpen, ShieldCheck, MapPin, Users, Award, Zap, IdCard, CarFront, Map } from 'lucide-react';
import { NavItem, Package, Testimonial, Feature, FAQItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Rijlessen', path: '/rijlessen' },
  { label: 'Spoed', path: '/spoed' },
  { label: 'Theorie', path: '/theorie' },
  { label: 'Prijzen', path: '/tarieven' },
  { label: 'Elite Club', path: '/elite-club' },
  { label: 'Contact', path: '/contact' },
];

export const PACKAGES: Package[] = [
  {
    id: 'starter',
    name: 'Instap Pakket',
    price: 995,
    lessons: 15,
    included: true,
    features: ['15 praktijklessen', 'Praktijkexamen', 'Persoonlijke instructeur', 'Inzicht in vorderingen app'],
  },
  {
    id: 'basic',
    name: 'Basis Pakket',
    price: 1650,
    lessons: 25,
    included: true,
    popular: true,
    features: ['25 praktijklessen', 'Praktijkexamen', 'Tussentijdse Toets (TTT)', 'Theoriecursus online', 'Examengarantie (optie)'],
  },
  {
    id: 'complete',
    name: 'Zekerheid Pakket',
    price: 2250,
    lessons: 35,
    included: true,
    features: ['35 praktijklessen', 'Praktijkexamen + TTT', 'Theorie dagcursus', 'Gratis herexamen', 'Spoedopleiding mogelijk'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sophie de Vries',
    date: 'Jan 2024',
    text: 'In één keer geslaagd! Super fijne instructeur die echt de tijd voor je neemt. Geen stress, gewoon goed leren rijden.',
    passed: true,
    city: 'Den Haag',
    image: 'https://placehold.co/150x150/1e293b/cbd5e1?text=Sophie',
  },
  {
    id: '2',
    name: 'Mark Jansen',
    date: 'Feb 2024',
    text: 'De spoedcursus gedaan in 10 dagen. Intensief maar perfect geregeld. Bedankt Driving School!',
    passed: true,
    city: 'Rijswijk',
    image: 'https://placehold.co/150x150/1e293b/cbd5e1?text=Mark',
  },
  {
    id: '3',
    name: 'Fatima El Amrani',
    date: 'Dec 2023',
    text: 'Eindelijk mijn rijbewijs. Na slechte ervaringen elders hier direct op mijn gemak. Aanrader voor iedereen.',
    passed: true,
    city: 'Delft',
    image: 'https://placehold.co/150x150/1e293b/cbd5e1?text=Fatima',
  },
];

export const FEATURES: Feature[] = [
  {
    icon: CarFront,
    title: 'Nieuwe Lesauto\'s',
    description: 'Rijd in moderne, veilige en comfortabele voertuigen (Mercedes/Audi/VW).',
  },
  {
    icon: Clock,
    title: 'Geen Wachttijden',
    description: 'Direct starten. Wij hebben ruimte voor nieuwe leerlingen zonder wachtlijst.',
  },
  {
    icon: Award,
    title: 'Hoog Slagingspercentage',
    description: 'Onze gestructureerde methode zorgt voor resultaat boven het landelijk gemiddelde.',
  },
  {
    icon: Users,
    title: 'Vaste Instructeur',
    description: 'Je krijgt één vaste begeleider die jouw progressie door en door kent.',
  },
];

export const CITIES = ['Den Haag', 'Delft', 'Rijswijk', 'Zoetermeer', 'Wateringen', 'Leidschendam'];

export const FAQS: FAQItem[] = [
  {
    question: "Hoe snel kan ik beginnen?",
    answer: "Je kunt meestal binnen 3-5 werkdagen je eerste proefles rijden. Na de proefles plannen we direct je vervolglessen in."
  },
  {
    question: "Kan ik in termijnen betalen?",
    answer: "Ja, voor pakketten vanaf €1000 bieden wij de mogelijkheid om in 2 of 3 termijnen te betalen zonder extra rente."
  },
  {
    question: "Wat als ik zak voor mijn examen?",
    answer: "Dat kan gebeuren. Bij ons Zekerheid Pakket zit een herexamen inbegrepen. We analyseren de uitslag en plannen gericht lessen om het de volgende keer wel te halen."
  },
  {
    question: "Bieden jullie ook automaat lessen aan?",
    answer: "Jazeker! Wij hebben gespecialiseerde instructeurs en voertuigen voor automaat rijlessen."
  }
];