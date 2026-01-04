import { X, Check } from 'lucide-react';

export default function Comparison() {
  const otherAgencies = [
    'Generic content templates',
    'Monthly reporting only',
    'Separate teams for different platforms',
    'Long-term contracts required',
    'One-size-fits-all approach',
  ];

  const profResults = [
    "If it doesn't work, we refund you",
    "Start small and see if we're a good fit",
    'Facebook, Instagram, Google, we cover it all',
    'Stay flexible - no long-term commitments required',
    "Regular calls to review what's working",
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-slate-900 mb-4">
          Why choose{' '}
          <span className="text-amber-600">KI Brüder</span> over everyone else?
        </h2>
        <p className="text-xl text-slate-600 text-center mb-16">
          See the difference for yourself
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="bg-slate-50 p-8 rounded-2xl border-2 border-slate-200">
            <h3 className="text-2xl font-bold text-slate-700 mb-8 text-center">
              Other Agencies
            </h3>
            <ul className="space-y-4">
              {otherAgencies.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="bg-red-100 rounded-full p-1 mt-1">
                    <X size={16} className="text-red-600" />
                  </div>
                  <span className="text-slate-600 text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-8 rounded-2xl border-2 border-amber-600 shadow-xl">
            <h3 className="text-2xl font-bold text-amber-900 mb-8 text-center">
              KI Brüder
            </h3>
            <ul className="space-y-4">
              {profResults.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="bg-amber-600 rounded-full p-1 mt-1">
                    <Check size={16} className="text-white" />
                  </div>
                  <span className="text-slate-800 text-lg font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
