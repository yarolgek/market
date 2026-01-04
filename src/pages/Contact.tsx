import Navigation from '../components/Navigation';
import ContactHero from '../components/ContactHero';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

export default function Contact() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <ContactHero />
      <ContactForm />
      <Footer />
    </div>
  );
}
