import { Mail, Phone, MapPin, Clock, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    subject: 'General Inquiry',
    message: '',
    honeypot: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject) {
      newErrors.subject = 'Please select a subject';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.honeypot) {
      return;
    }

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const { error: dbError } = await supabase
        .from('contact_submissions')
        .insert([
          {
            full_name: formData.fullName,
            email: formData.email.toLowerCase(),
            phone: formData.phone || null,
            company_name: formData.companyName || null,
            subject: formData.subject,
            message: formData.message,
          },
        ]);

      if (dbError) {
        setErrors({ fullName: 'Something went wrong. Please try again.' });
      } else {
        setSuccess(true);
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          companyName: '',
          subject: 'General Inquiry',
          message: '',
          honeypot: '',
        });
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch (err) {
      setErrors({ fullName: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 p-8 sm:p-12 rounded-2xl border-2 border-amber-200">
              {success ? (
                <div className="text-center py-12">
                  <div className="flex justify-center mb-4">
                    <div className="bg-amber-600 rounded-full p-3">
                      <CheckCircle className="text-white" size={32} />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    Message sent!
                  </h3>
                  <p className="text-slate-600 text-lg">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={handleChange}
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-900 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600/20 transition-all ${
                          errors.fullName
                            ? 'border-red-300 focus:border-red-600'
                            : 'border-amber-300 focus:border-amber-600'
                        }`}
                        disabled={loading}
                      />
                      {errors.fullName && (
                        <p className="text-red-600 text-sm mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-900 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600/20 transition-all ${
                          errors.email
                            ? 'border-red-300 focus:border-red-600'
                            : 'border-amber-300 focus:border-amber-600'
                        }`}
                        disabled={loading}
                      />
                      {errors.email && (
                        <p className="text-red-600 text-sm mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-900 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+49 123 456789"
                        className="w-full px-4 py-3 border-2 border-amber-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 transition-all disabled:opacity-60"
                        disabled={loading}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-900 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Your Company"
                        className="w-full px-4 py-3 border-2 border-amber-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 transition-all disabled:opacity-60"
                        disabled={loading}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600/20 transition-all ${
                        errors.subject
                          ? 'border-red-300 focus:border-red-600'
                          : 'border-amber-300 focus:border-amber-600'
                      } disabled:opacity-60`}
                      disabled={loading}
                    >
                      <option>General Inquiry</option>
                      <option>Paid Trial Information</option>
                      <option>Technical Support</option>
                      <option>Partnership Opportunity</option>
                      <option>Other</option>
                    </select>
                    {errors.subject && (
                      <p className="text-red-600 text-sm mt-1">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us more about your inquiry..."
                      rows={6}
                      className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600/20 transition-all resize-none ${
                        errors.message
                          ? 'border-red-300 focus:border-red-600'
                          : 'border-amber-300 focus:border-amber-600'
                      } disabled:opacity-60`}
                      disabled={loading}
                    />
                    {errors.message && (
                      <p className="text-red-600 text-sm mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-amber-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-amber-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-200"
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>

                  <p className="text-center text-sm text-slate-600">
                    Your information is secure and will never be shared with third parties.
                  </p>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Contact Info</h3>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-600">
                      <Mail className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-600">Email</p>
                    <p className="text-lg font-semibold text-slate-900">
                      <a href="mailto:info@kibrueder.de" className="hover:text-amber-600 transition-colors">
                        info@kibrueder.de
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-600">
                      <Phone className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-600">Phone</p>
                    <p className="text-lg font-semibold text-slate-900">
                      <a href="tel:+491781698587" className="hover:text-amber-600 transition-colors">
                        +49 178 1698587
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-600">
                      <Clock className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-600">Business Hours</p>
                    <p className="text-lg font-semibold text-slate-900">
                      Monday - Friday<br />
                      9AM - 6PM CET
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-6">
                  <div className="flex gap-3 items-start">
                    <MapPin className="text-amber-600 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-sm font-semibold text-slate-600 mb-1">Response Time</p>
                      <p className="text-slate-900 font-semibold">
                        Typically within 24 hours
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
