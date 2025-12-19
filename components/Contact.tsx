'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(false);

    try {
      const response = await fetch('/api/form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formId: 'contact',
          formData: {
            name: name,
            email: email,
            message: message
          },
          userAgent: navigator.userAgent
        })
      });

      const result = await response.json();

      if (response.ok && result.success === true) {
        setSuccess(true);
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-light text-gray-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-secondary-500 font-light">
            Whether you're navigating a complex transaction or seeking strategic counsel, we're here to help. Reach out to discuss how we can support your objectives.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-normal text-gray-900 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-normal text-gray-900 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="your.email@company.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-normal text-gray-900 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  disabled={loading}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Tell us about your needs and how we can assist you..."
                />
              </div>

              {success && (
                <div className="p-4 bg-green-50 border border-green-200 text-green-800 text-sm">
                  Thank you! We'll be in touch soon.
                </div>
              )}

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-sm">
                  Unable to send message. Please try again.
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-primary-500 text-white font-normal hover:bg-accent-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-normal text-gray-900 mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-primary-500 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-light text-secondary-500 mb-1">Email</div>
                    <a
                      href="mailto:contact@morrisonassociates.com"
                      className="text-gray-900 hover:text-primary-500 transition-colors"
                    >
                      contact@morrisonassociates.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-primary-500 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-light text-secondary-500 mb-1">Phone</div>
                    <a
                      href="tel:+12125551234"
                      className="text-gray-900 hover:text-primary-500 transition-colors"
                    >
                      +1 (212) 555-1234
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-primary-500 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-light text-secondary-500 mb-1">Location</div>
                    <div className="text-gray-900">
                      123 Corporate Boulevard<br />
                      Suite 500<br />
                      New York, NY 10001
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-200">
              <p className="text-sm font-light text-secondary-500">
                We typically respond to inquiries within one business day. For urgent matters, please call our office directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}