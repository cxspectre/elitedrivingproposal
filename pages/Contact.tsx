import React, { useState } from 'react';
import { SectionHeader, Button } from '../components/UI';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    package: 'proefles',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert('Bedankt voor je aanvraag! We nemen binnen 24 uur contact met je op.');
  };

  return (
    <div className="bg-dark-950 min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader title="Neem contact op" subtitle="Start vandaag" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <p className="text-xl text-slate-300 leading-relaxed">
              Heb je vragen over onze pakketten of wil je direct een proefles inplannen? 
              Vul het formulier in of stuur ons een appje.
            </p>

            <div className="grid gap-6">
              <div className="flex items-start gap-4 p-6 bg-dark-900 rounded-xl border border-white/5">
                <div className="bg-brand-500/10 p-3 rounded text-brand-500">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Bel of App ons</h4>
                  <p className="text-slate-400 text-sm mb-2">Ma t/m Vr: 09:00 - 18:00</p>
                  <a href="tel:0701234567" className="text-white hover:text-brand-500 font-medium block">070 123 45 67</a>
                  <a href="https://wa.me/31612345678" className="text-brand-500 hover:text-white font-medium block mt-1">Stuur WhatsApp &rarr;</a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-dark-900 rounded-xl border border-white/5">
                <div className="bg-brand-500/10 p-3 rounded text-brand-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Locatie</h4>
                  <p className="text-slate-400 text-sm">
                    Hoofdstraat 1<br/>
                    2500 AA Den Haag
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-6 bg-dark-900 rounded-xl border border-white/5">
                <div className="bg-brand-500/10 p-3 rounded text-brand-500">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Lestijden</h4>
                  <p className="text-slate-400 text-sm">
                    Maandag - Vrijdag: 08:00 - 21:00<br/>
                    Zaterdag: 09:00 - 17:00<br/>
                    Zondag: In overleg
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-dark-900 p-8 rounded-2xl border border-white/10 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6">Inschrijven / Proefles</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Volledige Naam</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required
                  className="w-full bg-dark-950 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                  placeholder="Jouw naam"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required
                    className="w-full bg-dark-950 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                    placeholder="jouw@email.nl"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-2">Telefoonnummer</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    required
                    className="w-full bg-dark-950 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                    placeholder="06 12345678"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="package" className="block text-sm font-medium text-slate-300 mb-2">Ik heb interesse in</label>
                <select 
                  id="package" 
                  name="package" 
                  className="w-full bg-dark-950 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors appearance-none"
                  value={formData.package}
                  onChange={handleChange}
                >
                  <option value="proefles">Gratis Proefles</option>
                  <option value="starter">Instap Pakket</option>
                  <option value="basic">Basis Pakket</option>
                  <option value="complete">Zekerheid Pakket</option>
                  <option value="spoed">Spoedcursus</option>
                  <option value="theorie">Theorie Cursus</option>
                  <option value="other">Anders / Vraag</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Opmerkingen (optioneel)</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={4}
                  className="w-full bg-dark-950 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                  placeholder="Bijvoorbeeld: Ik wil graag rijden in de avonden."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <Button type="submit" className="w-full text-lg">
                Aanvraag Versturen
              </Button>
              <p className="text-xs text-center text-slate-500 mt-4">
                Je gegevens worden veilig verwerkt. We nemen zo snel mogelijk contact op.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
