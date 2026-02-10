import React from 'react';
import { SectionHeader, Button, CheckList } from '../components/UI';
import { Zap, BookOpen, UserCheck, CarFront, Shield } from 'lucide-react';

interface ServicePageProps {
  type: 'rijlessen' | 'spoed' | 'theorie' | '2todrive';
}

const ServiceContent = {
  rijlessen: {
    title: "Reguliere Rijlessen",
    subtitle: "Rijopleiding B",
    description: "Onze reguliere rijopleiding is flexibel en past zich aan jouw tempo aan. Of je nu 1 of 2 keer per week wilt lessen, wij maken een plan op maat.",
    features: [
      "Lessen in moderne auto's",
      "Vaste instructeur",
      "Flexibele lestijden (ook 's avonds en weekend)",
      "Inzicht in vorderingen via app"
    ],
    icon: CarFront,
    cta: "Vraag Proefles Aan"
  },
  spoed: {
    title: "Spoedcursus",
    subtitle: "Snel Geslaagd",
    description: "Heb je haast? Met onze spoedcursus kun je je rijbewijs halen in 10, 15 of 20 dagen. We plannen intensieve blokken en reserveren je examen direct vooruit.",
    features: [
      "Rijbewijs in 2 - 4 weken",
      "Intensieve begeleiding",
      "Direct examendatum gereserveerd",
      "Hoog slagingspercentage"
    ],
    icon: Zap,
    cta: "Start Spoedcursus"
  },
  theorie: {
    title: "Theoriecursus",
    subtitle: "100% Voorbereid",
    description: "Geen zin om wekenlang in boeken te duiken? Volg onze effectieve dagcursus. We behandelen alle examenonderdelen zodat jij in één keer slaagt.",
    features: [
      "Klassikale les van topdocenten",
      "Inclusief lunch en drinken",
      "Oefenen met CBR vragen",
      "99% slagingskans"
    ],
    icon: BookOpen,
    cta: "Boek Theoriecursus"
  },
  '2todrive': {
    title: "2toDrive",
    subtitle: "Starten op je 16,5e",
    description: "Waarom wachten tot je 18 bent? Met 2toDrive kun je al starten met lessen als je 16,5 jaar oud bent. Vanaf je 17e mag je praktijkexamen doen.",
    features: [
      "Starten met 16,5 jaar",
      "Examen doen op je 17e",
      "Rijden met coach tot je 18e",
      "Meer ervaring = veiliger rijden"
    ],
    icon: UserCheck,
    cta: "Inschrijven 2toDrive"
  }
};

const Services: React.FC<ServicePageProps> = ({ type }) => {
  const content = ServiceContent[type];
  const Icon = content.icon;

  return (
    <div className="bg-dark-950 min-h-screen pt-20">
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-brand-500 rounded-xl flex items-center justify-center text-dark-950 shadow-lg shadow-brand-500/20">
               <Icon size={32} />
            </div>
            <div>
              <span className="text-brand-500 font-bold uppercase tracking-wider text-sm">{content.subtitle}</span>
              <h1 className="text-4xl md:text-5xl font-bold text-white">{content.title}</h1>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
             <div>
               <p className="text-xl text-slate-300 leading-relaxed mb-8">
                 {content.description}
               </p>
               <h3 className="text-white font-bold text-lg mb-4">Wat je krijgt:</h3>
               <div className="mb-8">
                 <CheckList items={content.features} />
               </div>
               <Button to="/contact" size="lg">
                 {content.cta}
               </Button>
             </div>
             
             <div className="bg-dark-900 p-8 rounded-2xl border border-white/5">
                <h3 className="text-white font-bold mb-6">Veelgestelde vragen over {content.title}</h3>
                {/* Simplified dynamic FAQ placeholder */}
                <div className="space-y-4">
                  <div className="border-b border-white/5 pb-4">
                    <h4 className="text-brand-500 font-medium mb-1">Is dit voor iedereen geschikt?</h4>
                    <p className="text-sm text-slate-400">Ja, wij passen de lessen aan op jouw niveau en leersnelheid.</p>
                  </div>
                  <div className="border-b border-white/5 pb-4">
                    <h4 className="text-brand-500 font-medium mb-1">Wat zijn de kosten?</h4>
                    <p className="text-sm text-slate-400">Bekijk onze <a href="/#/tarieven" className="underline">tarieven pagina</a> voor actuele prijzen.</p>
                  </div>
                  <div>
                    <h4 className="text-brand-500 font-medium mb-1">Hoe meld ik me aan?</h4>
                    <p className="text-sm text-slate-400">Klik op de knop hiernaast of stuur ons een berichtje via WhatsApp.</p>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;