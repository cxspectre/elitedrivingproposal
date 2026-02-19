import React from 'react';
import { SectionHeader, Button } from '../components/UI';
import { Camera } from 'lucide-react';

// Generate more dummy data for gallery
const GALLERY_ITEMS = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  name: ['Lars', 'Sanne', 'Mo', 'Isa', 'Daan', 'Emma', 'Lucas', 'Julia', 'Sem', 'Mila', 'Finn', 'Nora'][i % 12],
  date: `Okt 2023`,
  image: `https://placehold.co/400x400/0f172a/cbd5e1?text=Student+${i + 1}`,
  city: ['Den Haag', 'Delft', 'Rijswijk', 'Zoetermeer'][i % 4]
}));

const EliteClub: React.FC = () => {
  return (
    <div className="bg-dark-950 min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader title="Elite Club" subtitle="Wall of Fame" />
        
        <p className="text-center text-slate-400 max-w-2xl mx-auto -mt-8 mb-16">
          Trots op onze leerlingen! Zij hebben hun rijbewijs gehaald bij Driving School. 
          Ben jij de volgende die we hier mogen feliciteren?
        </p>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {GALLERY_ITEMS.map((item) => (
            <div key={item.id} className="group relative aspect-square overflow-hidden rounded-xl bg-dark-900 border border-white/5">
              <img 
                src={item.image} 
                alt={`Geslaagd: ${item.name}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-transparent to-transparent opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-bold text-lg">{item.name}</p>
                <div className="flex justify-between items-center text-xs text-brand-500 font-medium uppercase tracking-wider">
                  <span>{item.city}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-brand-500 rounded-2xl p-8 md:p-12 relative overflow-hidden text-center">
           <div className="relative z-10">
             <Camera className="w-16 h-16 text-dark-950 mx-auto mb-6" />
             <h3 className="text-3xl md:text-4xl font-bold text-dark-950 mb-4">Jouw foto hier binnenkort?</h3>
             <p className="text-dark-900/80 text-lg mb-8 max-w-xl mx-auto">
               Begin vandaag nog met lessen en sluit je aan bij de Elite Club.
             </p>
             <Button to="/contact" className="bg-dark-950 text-white hover:bg-dark-900 shadow-xl">
               Start je opleiding
             </Button>
           </div>
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        </div>
      </div>
    </div>
  );
};

export default EliteClub;