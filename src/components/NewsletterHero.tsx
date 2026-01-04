export default function NewsletterHero() {
  return (
    <section id="newsletter-hero" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-white to-amber-50">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight mb-8">
          THE Newsletter To <span className="text-amber-600">Grow Your Business.</span>
        </h1>
        <div className="space-y-4 text-xl sm:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          <p>Simple marketing tactics that actually work for local businesses.</p>
          <p>No fluff, no theory - just proven strategies you can use this week to bring more customers through your door.</p>
        </div>
      </div>
    </section>
  );
}
