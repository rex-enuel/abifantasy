'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Label } from '@/components/ui/Input';
import { toast } from '@/components/ui/Toast';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success('Message sent! We\'ll get back to you within 24 hours.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        toast.error('Failed to send message. Please try again.');
      }
    } catch {
      toast.error('Network error. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-20 md:pt-24">
        {/* Hero */}
        <section className="py-16 md:py-24 bg-cream-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-100 text-gold-700 text-sm font-medium mb-6 tracking-wide uppercase">
              Get in Touch
            </span>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-medium text-charcoal-900 leading-tight tracking-tight mb-6">
              We'd Love to<br />
              <span className="text-gold-500">Hear from You</span>
            </h1>
            <p className="text-lg md:text-xl text-charcoal-600 leading-relaxed max-w-3xl mx-auto">
              Have questions about our collections, custom orders, or need styling advice? Our team is here to help.
            </p>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
              {/* Contact Info */}
              <div className="lg:col-span-1 space-y-8">
                <div>
                  <h2 className="font-display text-2xl md:text-3xl font-medium text-charcoal-900 mb-4">
                    Let's Connect
                  </h2>
                  <p className="text-charcoal-600 leading-relaxed mb-8">
                    Whether you're planning your wedding, need a custom piece, or just want to say hello — we're all ears.
                  </p>

                  <div className="space-y-6">
                    <a href="mailto:hello@abifantasy.com" className="flex items-start gap-4 p-4 bg-cream-50 rounded-xl hover:bg-gold-50 transition-colors group">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-white transition-colors">
                        <svg className="w-6 h-6 text-gold-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-medium text-charcoal-900">Email Us</h3>
                        <p className="text-charcoal-600">hello@abifantasy.com</p>
                        <p className="text-sm text-charcoal-500">We respond within 24 hours</p>
                      </div>
                    </a>

                    <a href="https://wa.me/2348000000000" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-4 bg-cream-50 rounded-xl hover:bg-gold-50 transition-colors group">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-white transition-colors">
                        <svg className="w-6 h-6 text-gold-600 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M20.52 3.48A11.95 11.95 0 0012 0C5.373 0 0 5.373 0 12c0 2.497.742 4.87 2.09 6.885L0 24l6.624-1.766c2.155.662 4.522 1.066 6.985 1.066 6.627 0 12-5.373 12-12 0-2.583-.68-5.042-1.886-7.123a11.88 11.88 0 00-3.5-3.5zM12 19.56c-1.71 0-3.363-.56-4.76-1.522l-2.392.634.65-2.42c-.987-1.13-1.557-2.655-1.557-4.318 0-4.143 3.358-7.5 7.5-7.5s7.5 3.357 7.5 7.5c0 1.726-.54 3.314-1.472 4.655.8.82 1.342 1.947 1.342 3.18 0 4.142-3.358 7.5-7.5 7.5z"/>
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-medium text-charcoal-900">WhatsApp</h3>
                        <p className="text-charcoal-600">+234 800 000 0000</p>
                        <p className="text-sm text-charcoal-500">Mon-Fri, 9am-6pm WAT</p>
                      </div>
                    </a>

                    <div className="flex items-start gap-4 p-4 bg-cream-50 rounded-xl">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center">
                        <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-medium text-charcoal-900">Visit Our Atelier</h3>
                        <p className="text-charcoal-600">12 Adeola Odeku Street</p>
                        <p className="text-charcoal-600">Victoria Island, Lagos</p>
                        <p className="text-sm text-charcoal-500">By appointment only</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="pt-8 border-t border-cream-200">
                  <h3 className="font-medium text-charcoal-900 mb-4">Follow Our Journey</h3>
                  <div className="flex gap-3">
                    <a href="https://instagram.com/abifantasy_" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-cream-100 flex items-center justify-center text-charcoal-500 hover:bg-gold-500 hover:text-white transition-colors" aria-label="Instagram">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-3.584-.069-4.849-.149-3.227-1.664-4.771-4.919-4.919-1.266-.057-1.645-.069-4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    </a>
                    <a href="https://tiktok.com/@abifantasy_" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-cream-100 flex items-center justify-center text-charcoal-500 hover:bg-gold-500 hover:text-white transition-colors" aria-label="TikTok">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.52 0.02v4.12h3.98c-.28 1.7-.86 3.08-1.84 4.02-1.26 1.18-3.28 1.82-5.62 1.82-4.02 0-7.04-2.58-7.04-6.34 0-3.54 2.8-6.12 6.64-6.12 2.12 0 3.7.88 4.72 1.6v4.42h-3.3c-2.54 0-3.04 1.44-3.04 2.9 0 1.04.58 1.92 1.66 2.24 1.04.32 1.86.22 2.44.16v3.82c-4.44-.72-7.48-4.12-7.48-8.76 0-5.06 3.86-9.02 9.22-9.02 2.98 0 5.54 1.4 6.88 3.3 1.36-1.58 3.52-2.76 5.76-2.76 4.5 0 8.06 3.34 8.06 8.02 0 3.44-1.8 6.18-4.56 7.54.12.42.24.88.24 1.34 0 3.18-1.72 5.46-4.88 6.22-.68.18-1.4.22-2.16.12-2.22-.2-4.24-1.06-5.52-2.6-.24-.3-.18-.74.1-1.06.3-.3.72-.4 1.06-.3.48.14 1.06.22 1.64.22.92 0 1.64-.3 2.16-.9.58-.62.88-1.5.88-2.54 0-2.28-1.26-3.9-3.26-3.9-2.02 0-3.38 1.4-3.38 3.18 0 1.58 1.18 2.62 3.04 3.1v-6.08h3.78v2.84c-.6-.62-1.44-1.08-2.5-1.08-2.92 0-4.94 2.28-4.94 5.12 0 2.72 2.04 4.64 4.56 4.98v2.12c-4.9.36-8.24 3.26-8.24 7.86 0 5.06 3.82 9.06 9.12 9.06 3.86 0 7.2-2.08 7.2-6.16 0-2.26-.8-4.02-2.36-5.3 1.2-.98 2.04-2.38 2.04-4.26 0-3.66-2.68-6.14-6.48-6.14-1.4 0-2.74.38-3.76 1.08v-4.04h3.94v-3.72c.66-2.2 1.58-4.52 1.58-5.92 0-4.18-2.94-7.58-7.52-7.58-1.74 0-3.42.54-4.82 1.54z"/></svg>
                    </a>
                    <a href="https://pinterest.com/abifantasy_" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-cream-100 flex items-center justify-center text-charcoal-500 hover:bg-gold-500 hover:text-white transition-colors" aria-label="Pinterest">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-cream-50 rounded-2xl p-8 md:p-10">
                  <h2 className="font-display text-2xl md:text-3xl font-medium text-charcoal-900 mb-2">Send a Message</h2>
                  <p className="text-charcoal-600 mb-8">Fill out the form and we'll get back to you as soon as possible.</p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Your Name *</Label>
                        <Input id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Abiola Adebayo" />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="abiola@example.com" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="subject">Subject *</Label>
                      <select id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl focus:border-gold-500 focus:ring-2 focus:ring-gold-200 text-charcoal-900 appearance-none bg-no-repeat bg-right pr-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%2378716C\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundSize: '1rem' }}>
                        <option value="">Select a topic</option>
                        <option value="general">General Inquiry</option>
                        <option value="custom">Custom Order Request</option>
                        <option value="order">Existing Order</option>
                        <option value="wholesale">Wholesale / Stockist</option>
                        <option value="press">Press / Media</option>
                        <option value="careers">Careers</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Tell us about your vision, ask a question, or share your thoughts..."
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full md:w-auto" loading={isSubmitting}>
                      Send Message
                    </Button>

                    <p className="text-xs text-charcoal-400 text-center">
                      By submitting, you agree to our Privacy Policy. We'll never share your information.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 md:py-24 bg-charcoal-900">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-medium text-white mb-4">Frequently Asked</h2>
              <p className="text-charcoal-300 max-w-2xl mx-auto">Quick answers to common questions.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                { q: 'How long does custom design take?', a: 'Custom pieces typically take 2-4 weeks from design approval to completion. Complex designs may require additional time.' },
                { q: 'Do you ship internationally?', a: 'Yes, we ship worldwide. Shipping costs and delivery times vary by destination. Contact us for a quote.' },
                { q: 'Can I see pieces in person?', a: 'Our Lagos atelier is open by appointment only. Book a consultation to view collections and discuss custom designs.' },
                { q: 'What is your return policy?', a: 'Ready-to-ship items can be returned within 14 days. Custom pieces are non-returnable unless defective.' },
                { q: 'How do I care for my accessories?', a: 'Store in the provided box, avoid moisture and direct sunlight. Gently dust with a soft brush. Detailed care guide included with every order.' },
                { q: 'Do you offer wholesale?', a: 'Yes, we work with select boutiques and stockists. Email hello@abifantasy.com with "Wholesale" in the subject line.' },
              ].map((faq, i) => (
                <details key={i} className="group bg-charcoal-800 rounded-xl p-6">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <h3 className="font-display text-lg font-medium text-white pr-4">{faq.q}</h3>
                    <svg className="w-5 h-5 text-gold-400 flex-shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-charcoal-300 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}