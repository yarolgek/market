import { Lightbulb, Settings, TrendingUp } from 'lucide-react';

export default function HowWeWork() {
  const steps = [
    {
      icon: Lightbulb,
      title: 'Plan Your Success',
      description:
        'We figure out who your customers are and what they want to hear before we start',
      number: '01',
    },
    {
      icon: Settings,
      title: 'Handle Everything Daily',
      description:
        "We create ads, schedule them, and manage all your campaigns so you don't have to",
      number: '02',
    },
    {
      icon: TrendingUp,
      title: 'Track What Works',
      description:
        "We see which posts bring in customers and do more of what's working",
      number: '03',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-yellow-50 to-amber-50 text-slate-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">
          It's <span className="text-amber-600">Straightforward</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-8xl font-bold text-amber-200/30 absolute -top-6 -left-4">
                {step.number}
              </div>
              <div className="relative">
                <div className="bg-amber-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <step.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">{step.title}</h3>
                <p className="text-slate-700 text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
