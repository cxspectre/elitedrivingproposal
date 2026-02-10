import React from 'react';
import { SectionHeader, Button, CheckList } from '../components/UI';
import { PACKAGES, FAQS } from '../constants';

const Pricing: React.FC = () => {
  return (
    <div className="bg-dark-950 min-h-screen">
      <div className="bg-dark-900 pt-20 pb-16">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <SectionHeader title="Kies het pakket dat bij jou past" subtitle="Tarieven" />
          <p className="text-slate-400 max-w-2xl mx-auto -mt-8 mb-8">
            Transparante prijzen, geen verborgen kosten. Betaling in termijnen is mogelijk voor alle pakketten.
          </p>
        </div>
      </div>

      {/* Packages Grid */}
      <div className="container mx-auto px-4 sm:px-6 py-16 -mt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => (
            <div key={pkg.id} className={`bg-dark-900 border ${pkg.popular ? 'border-brand-500 shadow-2xl shadow-brand-500/10' : 'border-white/10'} rounded-xl p-8 flex flex-col relative`}>
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-500 text-dark-950 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide shadow-lg">
                  Meest Gekozen
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <div className="text-4xl font-bold text-brand-500">€{pkg.price}</div>
                <p className="text-slate-500 text-sm mt-2">of in 3 termijnen van €{Math.round(pkg.price / 3)}</p>
              </div>

              <div className="border-t border-white/5 py-8 flex-grow">
                 <CheckList items={pkg.features} />
              </div>

              <div className="mt-4">
                 <Button variant={pkg.popular ? 'primary' : 'outline'} className="w-full" to="/contact">
                   Kies {pkg.name}
                 </Button>
                 <p className="text-center text-xs text-slate-500 mt-3">Excl. theorie-examen kosten (€45)</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Individual Rates Table */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto bg-dark-900 border border-white/5 rounded-xl overflow-hidden">
             <div className="p-6 border-b border-white/5">
                <h3 className="text-xl font-bold text-white">Losse Tarieven</h3>
             </div>
             <div className="divide-y divide-white/5">
               <div className="flex justify-between p-6 hover:bg-white/5 transition-colors">
                 <span className="text-slate-300">Losse rijles (60 min)</span>
                 <span className="text-white font-bold">€65,00</span>
               </div>
               <div className="flex justify-between p-6 hover:bg-white/5 transition-colors">
                 <span className="text-slate-300">Praktijkexamen CBR</span>
                 <span className="text-white font-bold">€295,00</span>
               </div>
               <div className="flex justify-between p-6 hover:bg-white/5 transition-colors">
                 <span className="text-slate-300">Tussentijdse Toets (TTT)</span>
                 <span className="text-white font-bold">€260,00</span>
               </div>
               <div className="flex justify-between p-6 hover:bg-white/5 transition-colors">
                 <span className="text-slate-300">Theorie Dagcursus + Examen</span>
                 <span className="text-white font-bold">€129,00</span>
               </div>
               <div className="flex justify-between p-6 hover:bg-white/5 transition-colors">
                 <span className="text-slate-300">Faalangstexamen toeslag</span>
                 <span className="text-white font-bold">€65,00</span>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <SectionHeader title="Veelgestelde vragen" subtitle="FAQ" />
          <div className="space-y-6">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-dark-950 p-6 rounded-lg border border-white/5">
                <h4 className="text-lg font-bold text-white mb-2">{faq.question}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
