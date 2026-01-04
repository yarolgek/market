import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToCTA = () => {
    const element = document.getElementById('final-cta');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-white to-amber-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight mb-6">
            We'll rank you into the top 3 of{' '}
            <span className="text-amber-600">Google Maps</span> in 90 days -{' '}
            <span className="text-amber-600">Guaranteed</span>
          </h1>
          <p className="text-xl sm:text-2xl text-slate-600 mb-10 leading-relaxed">
            Stop waiting for customers to find you. We put your business in front of locals
            actively searching for your services - starting this month.
          </p>
          <button
            onClick={scrollToCTA}
            className="inline-flex items-center gap-2 bg-amber-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-amber-700 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 duration-200"
          >
            Book a call
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
