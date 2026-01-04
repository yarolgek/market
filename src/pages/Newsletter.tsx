import Navigation from '../components/Navigation';
import NewsletterHero from '../components/NewsletterHero';
import NewsletterForm from '../components/NewsletterForm';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

export default function Newsletter() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <NewsletterHero />
      <NewsletterForm />
      <FAQ />
      <Footer />
    </div>
  );
}
