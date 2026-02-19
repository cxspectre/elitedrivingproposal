import React from 'react';
import { Star, ArrowRight, Shield, Clock, Award, MapPin, Check, CarFront, IdCard, PartyPopper, MessageCircle } from 'lucide-react';
import { Button, SectionHeader } from '../components/UI';
import { FEATURES, TESTIMONIALS, CITIES, PACKAGES } from '../constants';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://placehold.co/1920x1080/0f172a/cbd5e1?text=Student+Driving+New+Car" 
            alt="Driving lesson in action" 
            className="w-full h-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-950 via-dark-950/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10 pt-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            
            {/* Hero Content */}
            <div className="max-w-3xl lg:w-1/2">
              <div className="flex items-center gap-2 mb-6">
                 <div className="flex text-brand-500">
                   {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                 </div>
                 <span className="text-slate-300 text-sm font-medium">4.9/5 uit 500+ Google Reviews</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                Rijles met structuur.<br/>
                <span className="text-brand-500">Zelfverzekerd</span> de weg op.
              </h1>
              
              <p className="text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">
                Geen wachttijden. Start deze week nog in een nieuwe lesauto. 
                Wij helpen je snel aan dat roze pasje!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button to="/contact" size="lg" className="shadow-brand-500/25 shadow-xl flex items-center gap-2">
                  <CarFront size={20} /> Start met een Proefles
                </Button>
                <Button to="/tarieven" variant="secondary" size="lg">
                  Bekijk Pakketten
                </Button>
              </div>

              <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-slate-400">
                {CITIES.slice(0, 4).map(city => (
                  <span key={city} className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-brand-500" /> {city}
                  </span>
                ))}
              </div>
            </div>

            {/* Hero Graphic - Driving Vibe */}
            <div className="lg:w-1/2 hidden lg:flex justify-center relative">
               {/* Decorative Circles */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-3xl"></div>
               
               <div className="relative z-10 transform rotate-[-5deg] hover:rotate-0 transition-transform duration-500">
                  {/* Mock License Card */}
                  <div className="w-[320px] h-[200px] bg-gradient-to-br from-rose-200 to-rose-300 rounded-2xl shadow-2xl border-t border-white/40 flex flex-col p-5 relative overflow-hidden group">
                     {/* Gloss Effect */}
                     <div className="absolute -top-10 -left-10 w-20 h-40 bg-white/30 skew-x-[30deg] blur-md"></div>
                     
                     <div className="flex justify-between items-start mb-2">
                        <div className="flex gap-2">
                          <div className="w-8 h-5 bg-blue-700 rounded-sm flex items-center justify-between px-0.5">
                             <div className="text-[6px] text-white">★</div>
                             <span className="text-[8px] font-bold text-white">NL</span>
                          </div>
                          <span className="text-[10px] font-bold text-rose-900/60 uppercase">Rijbewijs</span>
                        </div>
                        <div className="font-bold text-rose-900 tracking-widest text-sm">DRIVING SCHOOL</div>
                     </div>
                     
                     <div className="flex gap-4 mt-2">
                        <div className="w-20 h-24 bg-rose-900/10 rounded-md border border-rose-900/10 grid place-items-center">
                           <CarFront className="text-rose-900/20" size={40} />
                        </div>
                        <div className="flex-1 space-y-2">
                           <div className="h-3 w-3/4 bg-rose-900/10 rounded"></div>
                           <div className="h-3 w-1/2 bg-rose-900/10 rounded"></div>
                           <div className="h-3 w-full bg-rose-900/10 rounded mt-4"></div>
                           <div className="h-8 w-full bg-rose-900/5 rounded mt-2 border border-rose-900/10 flex items-center justify-center">
                              <span className="text-xs font-bold text-rose-900">GESLAAGD!</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Floating Car Key Element */}
                  <div className="absolute -bottom-6 -right-6 bg-dark-900 p-4 rounded-2xl border border-white/10 shadow-xl flex items-center gap-3 animate-bounce duration-[3000ms]">
                     <div className="bg-brand-500 p-2 rounded-lg text-dark-950">
                        <CarFront size={24} />
                     </div>
                     <div>
                        <div className="text-xs text-slate-400">Jouw doel:</div>
                        <div className="font-bold text-white">De weg op!</div>
                     </div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Quick Access Grid */}
      <section className="bg-dark-900 py-12 border-b border-white/5">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 hover:bg-white/10 p-6 rounded-lg border border-white/5 transition-colors group cursor-pointer relative overflow-hidden">
              <Clock className="text-brand-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="text-xl font-bold text-white mb-2">Spoedcursus</h3>
              <p className="text-slate-400 mb-4">Rijbewijs halen in 10, 15 of 20 dagen? Intensieve begeleiding.</p>
              <Link to="/spoed" className="text-brand-500 font-bold flex items-center gap-2 text-sm hover:gap-3 transition-all">
                Meer info <ArrowRight size={16} />
              </Link>
            </div>
            <div className="bg-white/5 hover:bg-white/10 p-6 rounded-lg border border-white/5 transition-colors group cursor-pointer relative overflow-hidden">
              <IdCard className="text-brand-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="text-xl font-bold text-white mb-2">Theorie in 1 dag</h3>
              <p className="text-slate-400 mb-4">Moeite met theorie? Volg onze succesvolle dagcursus. 99% kans.</p>
              <Link to="/theorie" className="text-brand-500 font-bold flex items-center gap-2 text-sm hover:gap-3 transition-all">
                Meld je aan <ArrowRight size={16} />
              </Link>
            </div>
            <div className="bg-white/5 hover:bg-white/10 p-6 rounded-lg border border-white/5 transition-colors group cursor-pointer relative overflow-hidden">
              <CarFront className="text-brand-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="text-xl font-bold text-white mb-2">2toDrive (16.5 jaar)</h3>
              <p className="text-slate-400 mb-4">Starten vanaf 16,5 jaar. Behaal je rijbewijs voordat je 18 bent.</p>
              <Link to="/2todrive" className="text-brand-500 font-bold flex items-center gap-2 text-sm hover:gap-3 transition-all">
                Lees regels <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-dark-950">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeader title="Jouw weg naar het rijbewijs" subtitle="Werkwijze" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-brand-500/0 via-brand-500/50 to-brand-500/0 z-0" />

            {[
              { step: "01", title: "Proefles", desc: "Vrijblijvende intake in de auto." },
              { step: "02", title: "Advies", desc: "Persoonlijk lesplan en pakketadvies." },
              { step: "03", title: "Lessen", desc: "Rijden in een vaste, moderne lesauto." },
              { step: "04", title: "Examen", desc: "Zelfverzekerd afrijden bij het CBR." }
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 text-center group">
                <div className="w-24 h-24 mx-auto bg-dark-900 border-2 border-brand-500 rounded-full flex items-center justify-center text-2xl font-bold text-brand-500 mb-6 shadow-[0_0_20px_rgba(245,158,11,0.2)] group-hover:scale-110 transition-transform">
                  {idx === 2 ? <CarFront size={32} /> : idx === 3 ? <PartyPopper size={32} /> : item.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm max-w-[200px] mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button to="/contact">Plan je Proefles Nu</Button>
          </div>
        </div>
      </section>

      {/* Features / Why Us */}
      <section className="py-24 bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
             <SectionHeader title="Waarom kiezen voor Driving School?" subtitle="Kwaliteit" align="left" />
             <div className="grid gap-8">
                {FEATURES.map((feature, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-12 h-12 bg-brand-500/10 rounded flex items-center justify-center text-brand-500 shrink-0">
                      <feature.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">{feature.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
          <div className="lg:w-1/2 relative group">
             <div className="absolute -inset-4 bg-brand-500/20 rounded-xl blur-2xl group-hover:bg-brand-500/30 transition-colors"></div>
             <img 
               src="https://placehold.co/800x600/0f172a/cbd5e1?text=New+Volkswagen+Golf+Lesauto" 
               alt="Instructor in car" 
               className="relative rounded-xl border border-white/10 shadow-2xl w-full"
             />
             {/* "L" plate graphic - stylized */}
             <div className="absolute -top-6 -right-6 w-24 h-24 bg-white rounded-lg shadow-xl flex items-center justify-center transform rotate-12 border-4 border-blue-600">
                <span className="text-blue-600 font-black text-6xl leading-none">L</span>
             </div>
             
             <div className="absolute -bottom-6 -left-6 bg-dark-800 p-6 rounded-lg border border-white/10 shadow-xl max-w-xs hidden sm:block">
               <p className="text-brand-500 font-bold text-lg mb-1">25+ Jaar Ervaring</p>
               <p className="text-slate-300 text-sm">Wij hebben duizenden leerlingen succesvol geholpen in de regio Den Haag.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Packages Preview */}
      <section className="py-24 bg-dark-950">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeader title="Transparante Tarieven" subtitle="Geen Verrassingen" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {PACKAGES.map((pkg) => (
              <div key={pkg.id} className={`bg-dark-900 border ${pkg.popular ? 'border-brand-500 ring-1 ring-brand-500/50' : 'border-white/10'} rounded-xl p-8 flex flex-col relative`}>
                {pkg.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-500 text-dark-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Meest Gekozen
                  </div>
                )}
                <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>
                <div className="mb-6">
                  <span className="text-3xl font-bold text-white">€{pkg.price}</span>
                  <span className="text-slate-500 text-sm"> / pakket</span>
                </div>
                
                <ul className="space-y-4 mb-8 flex-grow">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300 text-sm">
                      <div className="w-5 h-5 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0">
                         <Check size={12} className="text-brand-500" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button variant={pkg.popular ? 'primary' : 'outline'} to="/contact" className="w-full">
                  Kies dit pakket
                </Button>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/tarieven" className="text-slate-400 hover:text-brand-500 underline underline-offset-4 transition-colors">
              Bekijk alle tarieven en losse lessen
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeader title="Wat onze leerlingen zeggen" subtitle="Elite Club" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((review) => (
              <div key={review.id} className="bg-dark-950 p-8 rounded-xl border border-white/5">
                <div className="flex gap-1 text-brand-500 mb-4">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-slate-300 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-800 overflow-hidden">
                    <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{review.name}</p>
                    <p className="text-slate-500 text-xs">{review.city} • {review.passed ? 'Geslaagd' : 'Leerling'}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button to="/elite-club" variant="secondary">Bekijk alle geslaagden</Button>
          </div>
        </div>
      </section>
      
      {/* Locations SEO Grid */}
      <section className="py-16 bg-dark-950 border-t border-white/5">
        <div className="container mx-auto px-4 sm:px-6 text-center">
            <p className="text-slate-400 text-sm mb-6">Wij zijn actief in:</p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                {CITIES.map(city => (
                    <span key={city} className="text-slate-500 hover:text-brand-500 cursor-pointer font-medium text-lg transition-colors">
                        Rijschool {city}
                    </span>
                ))}
            </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-brand-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-dark-950/10 pattern-dots" /> 
        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-dark-950 mb-6">Klaar om te starten?</h2>
            <p className="text-dark-900/80 text-xl mb-8 max-w-2xl mx-auto">
                Plan vrijblijvend een proefles. We kijken naar je niveau en geven direct advies over het beste pakket voor jou.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button to="/contact" size="lg" className="bg-dark-950 text-white hover:bg-dark-900 flex items-center gap-2 justify-center">
                    <CarFront size={20} /> Proefles Inplannen
                </Button>
                <a 
                   href="https://wa.me/31612345678" 
                   target="_blank" 
                   rel="noreferrer"
                   className="inline-flex items-center justify-center font-bold tracking-wide transition-all duration-200 rounded transform hover:-translate-y-0.5 text-dark-950 border-2 border-dark-950 hover:bg-dark-950/5 text-base px-8 py-4 gap-2"
                >
                    <MessageCircle size={20} /> Stuur WhatsApp
                </a>
            </div>
        </div>
      </section>
    </>
  );
};

export default Home;