import { useState } from 'react';
import { Mail, CheckCircle, ArrowRight } from 'lucide-react';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-terracotta-600 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-terracotta-500/40 -translate-y-1/2 translate-x-1/3 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-terracotta-700/40 translate-y-1/2 -translate-x-1/4 blur-3xl" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cream-100/15 mb-6">
          <Mail size={24} className="text-cream-100" />
        </div>

        <p className="font-body text-xs tracking-[0.3em] uppercase text-gold-200 mb-3">
          Stay Inspired
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-semibold text-cream-100 mb-4">
          Join Our Community
        </h2>
        <p className="font-body text-base text-cream-200/80 leading-relaxed mb-10 max-w-lg mx-auto">
          Subscribe to receive curated décor inspiration, exclusive deals, and the latest arrivals — delivered straight to your inbox.
        </p>

        {submitted ? (
          <div className="flex flex-col items-center gap-4 animate-fade-up">
            <div className="w-16 h-16 rounded-full bg-cream-100/20 flex items-center justify-center">
              <CheckCircle size={32} className="text-cream-100" />
            </div>
            <h3 className="font-heading text-2xl font-semibold text-cream-100">
              You're on the list!
            </h3>
            <p className="font-body text-cream-200/80">
              Thank you for subscribing. Watch your inbox for beautiful inspiration.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Your email address"
                  className="w-full px-5 py-3.5 rounded-sm bg-cream-100/15 border border-cream-100/30 text-cream-100 placeholder-cream-200/50 font-body text-sm focus:outline-none focus:border-cream-100/60 focus:bg-cream-100/20 transition-all"
                  aria-label="Email address"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 font-body text-sm font-700 tracking-wider uppercase px-6 py-3.5 bg-cream-100 text-terracotta-600 hover:bg-cream-200 transition-all duration-200 rounded-sm shadow-warm whitespace-nowrap"
              >
                Subscribe
                <ArrowRight size={14} />
              </button>
            </div>
            {error && (
              <p className="mt-3 font-body text-sm text-gold-200 animate-fade-in">
                {error}
              </p>
            )}
            <p className="mt-4 font-body text-xs text-cream-200/50">
              No spam, ever. Unsubscribe at any time.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
