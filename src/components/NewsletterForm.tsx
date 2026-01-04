import { Mail, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);

    try {
      const { error: dbError } = await supabase
        .from('newsletter_subscriptions')
        .insert([{ email: email.toLowerCase() }]);

      if (dbError) {
        if (dbError.code === '23505') {
          setError('This email is already subscribed');
        } else {
          setError('Something went wrong. Please try again.');
        }
      } else {
        setSuccess(true);
        setEmail('');
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-slate-900 mb-16">
          Send Value To Your <span className="text-amber-600">Inbox</span>
        </h2>

        <div className="bg-gradient-to-br from-amber-50 to-yellow-50 p-8 sm:p-12 rounded-2xl shadow-lg border-2 border-amber-200">
          {success ? (
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-amber-600 rounded-full p-3">
                  <CheckCircle className="text-white" size={32} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                You're in!
              </h3>
              <p className="text-slate-600 text-lg">
                Check your inbox for your first actionable marketing tactic.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-600">
                  <Mail size={20} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-4 text-lg border-2 border-amber-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 transition-all"
                  disabled={loading}
                />
              </div>

              {error && (
                <div className="bg-red-100 border-2 border-red-300 text-red-800 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-amber-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-amber-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-200"
              >
                {loading ? 'Subscribing...' : 'Subscribe Now'}
              </button>

              <p className="text-center text-sm text-slate-600">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
