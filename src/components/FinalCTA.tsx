import { Calendar, ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-600 to-amber-700 text-white"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-8">
          <Calendar size={40} />
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
          Your Customer flood starts right here.
        </h2>
        <p className="text-xl sm:text-2xl mb-10 text-amber-50">
          Book a free 30 min call and we'll show you exactly how we'll fill your calendar
          with new customers.
        </p>
        <button className="inline-flex items-center gap-3 bg-white text-amber-600 px-10 py-5 rounded-lg text-xl font-bold hover:bg-amber-50 transition-all shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 duration-200">
          Book a call
          <ArrowRight size={24} />
        </button>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold mb-2">No Risk</div>
            <div className="text-amber-100">Money-back guarantee</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">No Contracts</div>
            <div className="text-amber-100">Cancel anytime</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">No Stress</div>
            <div className="text-amber-100">We handle everything</div>
          </div>
        </div>
      </div>
    </section>
  );
}
