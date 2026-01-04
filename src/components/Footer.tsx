import { Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = {
    seo: ['Local SEO', 'SEO', 'SEO services', 'SEO Analyse', 'Website Optimierung', 'Search Engine Marketing'],
    google: ['Google Maps Optimierung', 'Google Business Profile Optimierung', 'Google Ads Management', 'Google My Business Optimierung'],
    ads: ['Meta Ads', 'Facebook Ads', 'Digitale Werbung', 'Email Marketing'],
    website: ['Website Erstellung', 'Landing Page Design'],
    optimization: ['Conversion Optimierung', 'Web Analyse Setup', 'Lead Generierung'],
  };

  return (
    <footer id="newsletter" className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              KI<span className="text-amber-400">Brüder</span>
            </h3>
            <p className="text-slate-300 text-lg leading-relaxed">
              Google Rankings and Converting Websites - Built for local brick and mortar businesses.
            </p>
            <div className="mt-6">
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="bg-slate-800 p-3 rounded-lg hover:bg-amber-600 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={24} />
                </a>
                <a
                  href="#"
                  className="bg-slate-800 p-3 rounded-lg hover:bg-amber-600 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href="#"
                  className="bg-slate-800 p-3 rounded-lg hover:bg-amber-600 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter size={24} />
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('hero')}
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('newsletter')}
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  Newsletter
                </button>
              </li>
              <li>
                <a href="/contact" className="text-slate-300 hover:text-amber-400 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('final-cta')}
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  Book a call
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">SEO Services</h4>
            <ul className="space-y-2">
              {services.seo.map((service) => (
                <li key={service}>
                  <button className="text-slate-300 hover:text-amber-400 transition-colors text-sm">
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Google Services</h4>
            <ul className="space-y-2">
              {services.google.map((service) => (
                <li key={service}>
                  <button className="text-slate-300 hover:text-amber-400 transition-colors text-sm">
                    {service}
                  </button>
                </li>
              ))}
            </ul>
            <h4 className="text-lg font-semibold mt-6 mb-4">Ads & Marketing</h4>
            <ul className="space-y-2">
              {services.ads.map((service) => (
                <li key={service}>
                  <button className="text-slate-300 hover:text-amber-400 transition-colors text-sm">
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Website</h4>
            <ul className="space-y-2">
              {services.website.map((service) => (
                <li key={service}>
                  <button className="text-slate-300 hover:text-amber-400 transition-colors text-sm">
                    {service}
                  </button>
                </li>
              ))}
            </ul>
            <h4 className="text-lg font-semibold mt-6 mb-4">Optimization</h4>
            <ul className="space-y-2">
              {services.optimization.map((service) => (
                <li key={service}>
                  <button className="text-slate-300 hover:text-amber-400 transition-colors text-sm">
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>&copy; 2026 KI Brüder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
