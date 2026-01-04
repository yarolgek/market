import { Search, Users, MapPin } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Search,
      title: 'Ads To Get To The Top Of Google',
      description: 'Show up when locals search for what you offer',
    },
    {
      icon: Users,
      title: 'Converting Website',
      description: 'Convert clients that you get through ranking with your new website',
    },
    {
      icon: MapPin,
      title: 'Reach Number 1 On Google',
      description: 'Be the #1 on Google Maps organically.',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-slate-900 mb-16">
          How we can help you{' '}
          <span className="text-amber-600 italic">grooow</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-amber-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-amber-100"
            >
              <div className="bg-amber-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <service.icon className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {service.title}
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
