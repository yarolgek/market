import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const handleHomeClick = () => {
    if (location.pathname !== '/') {
      return;
    }
    scrollToSection('hero');
  };

  const handleNewsletterClick = () => {
    if (location.pathname !== '/') {
      return;
    }
    scrollToSection('newsletter');
  };

  const handleBookCallClick = () => {
    if (location.pathname !== '/') {
      return;
    }
    scrollToSection('final-cta');
  };

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <Link to="/">
              <img src="/kibrueder.png" alt="KI Brüder" className="h-12 w-auto" />
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              onClick={handleHomeClick}
              className="text-slate-700 hover:text-amber-600 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/newsletter"
              className="text-slate-700 hover:text-amber-600 transition-colors font-medium"
            >
              Newsletter
            </Link>
            <Link
              to="/contact"
              className="text-slate-700 hover:text-amber-600 transition-colors font-medium"
            >
              Contact
            </Link>
            <button
              onClick={handleBookCallClick}
              className="bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200"
            >
              Book a call
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 hover:text-amber-600"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-6 space-y-4">
            <Link
              to="/"
              onClick={handleHomeClick}
              className="block w-full text-left text-slate-700 hover:text-amber-600 transition-colors font-medium py-2"
            >
              Home
            </Link>
            <Link
              to="/newsletter"
              className="block w-full text-left text-slate-700 hover:text-amber-600 transition-colors font-medium py-2"
            >
              Newsletter
            </Link>
            <Link
              to="/contact"
              className="block w-full text-left text-slate-700 hover:text-amber-600 transition-colors font-medium py-2"
            >
              Contact
            </Link>
            <button
              onClick={handleBookCallClick}
              className="block w-full bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors text-center"
            >
              Book a call
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
