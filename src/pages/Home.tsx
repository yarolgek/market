import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Services from '../components/Services';
import HowWeWork from '../components/HowWeWork';
import Comparison from '../components/Comparison';
import FAQ from '../components/FAQ';
import Team from '../components/Team';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Services />
      <HowWeWork />
      <Comparison />
      <FAQ />
      <Team />
      <FinalCTA />
      <Footer />
    </div>
  );
}
