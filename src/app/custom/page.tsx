'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Label } from '@/components/ui/Input';
import { toast } from '@/components/ui/Toast';

export default function CustomPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Vision
    occasion: '',
    style: '',
    colors: '',
    materials: '',
    inspiration: '',
    // Step 2: Details
    budget: '',
    timeline: '',
    headSize: '',
    hairType: '',
    // Step 3: Contact
    name: '',
    email: '',
    phone: '',
    whatsapp: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleNext = () => {
    if (step === 1 && (!formData.occasion || !formData.style || !formData.colors)) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (step === 2 && (!formData.budget || !formData.timeline)) {
      toast.error('Please fill in all required fields');
      return;
    }
    setStep(prev => Math.min(prev + 1, 3));
  };

  const handleBack = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please fill in all contact details');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/custom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success('Custom design request submitted! Our team will contact you within 24 hours.');
        setFormData({
          occasion: '', style: '', colors: '', materials: '', inspiration: '',
          budget: '', timeline: '', headSize: '', hairType: '',
          name: '', email: '', phone: '', whatsapp: '',
        });
        setStep(1);
      } else {
        toast.error('Failed to submit. Please try again.');
      }
    } catch {
      toast.error('Network error. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { num: 1, title: 'Your Vision', desc: 'Tell us about your dream piece' },
    { num: 2, title: 'Details', desc: 'Budget, timeline & measurements' },
    { num: 3, title: 'Contact', desc: 'How to reach you' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-20 md:pt-24">
        {/* Hero */}
        <section className="py-16 md:py-24 bg-cream-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-100 text-gold-700 text-sm font-medium mb-6 tracking-wide uppercase">
              Bespoke Millinery
            </span>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-medium text-charcoal-900 leading-tight tracking-tight mb-6">
              Create Your<br />
              <span className="text-gold-500">Custom Piece</span>
            </h1>
            <p className="text-lg md:text-xl text-charcoal-600 leading-relaxed max-w-3xl mx-auto">
              From one-of-a-kind fascinators to personalized bridal fans. Share your vision and our artisans will bring it to life.
            </p>
          </div>
        </section>

        {/* Progress Steps */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 -mt-8 mb-12 relative z-10">
          <div className="flex items-center justify-center">
            {steps.map((s, i) => (
              <React.Fragment key={s.num}>
                <div className="flex flex-col items-center">
                  <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center font-medium text-lg transition-all duration-300
                    ${step > s.num ? 'bg-gold-500 text-white' : step === s.num ? 'bg-gold-500 text-white ring-4 ring-gold-200' : 'bg-cream-100 text-charcoal-400'}
                  `}>
                    {step > s.num ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : s.num}
                  </div>
                  <span className="mt-2 text-sm font-medium text-charcoal-600 hidden sm:block">{s.title}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`
                    flex-1 h-1 mx-4 max-w-xs transition-colors duration-300
                    ${step > s.num + 1 ? 'bg-gold-500' : 'bg-cream-200'}
                  `} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Form */}
        <section className="py-8 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="bg-cream-50 rounded-2xl p-8 md:p-10">
              <div className="mb-8">
                <h2 className="font-display text-2xl md:text-3xl font-medium text-charcoal-900 mb-2">
                  {steps[step - 1].title}
                </h2>
                <p className="text-charcoal-600">{steps[step - 1].desc}</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Vision */}
                {step === 1 && (
                  <>
                    <div>
                      <Label htmlFor="occasion">Occasion *</Label>
                      <select id="occasion" name="occasion" value={formData.occasion} onChange={handleChange} required className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl focus:border-gold-500 focus:ring-2 focus:ring-gold-200 text-charcoal-900 appearance-none bg-no-repeat bg-right pr-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%2378716C\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundSize: '1rem' }}>
                        <option value="">Select occasion</option>
                        <option value="wedding">Wedding (Bridal)</option>
                        <option value="wedding-guest">Wedding Guest</option>
                        <option value="engagement">Engagement Party</option>
                        <option value="bridal-shower">Bridal Shower</option>
                        <option value="derby">Derby / Race Day</option>
                        <option value="garden-party">Garden Party</option>
                        <option value="mother-of-bride">Mother of the Bride/Groom</option>
                        <option value="other">Other Special Event</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="style">Preferred Style *</Label>
                      <select id="style" name="style" value={formData.style} onChange={handleChange} required className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl focus:border-gold-500 focus:ring-2 focus:ring-gold-200 text-charcoal-900 appearance-none bg-no-repeat bg-right pr-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%2378716C\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundSize: '1rem' }}>
                        <option value="">Select style</option>
                        <option value="classic">Classic & Timeless</option>
                        <option value="modern">Modern & Minimalist</option>
                        <option value="romantic">Romantic & Ethereal</option>
                        <option value="bold">Bold & Statement</option>
                        <option value="vintage">Vintage Inspired</option>
                        <option value="cultural">Cultural / Traditional</option>
                        <option value="bohemian">Bohemian</option>
                        <option value="not-sure">Not Sure - Need Guidance</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="colors">Color Palette *</Label>
                      <Input
                        id="colors"
                        name="colors"
                        value={formData.colors}
                        onChange={handleChange}
                        required
                        placeholder="e.g., Ivory, blush pink, champagne gold accents"
                      />
                      <p className="text-xs text-charcoal-400 mt-1">Describe your color vision or match to your outfit</p>
                    </div>

                    <div>
                      <Label htmlFor="materials">Preferred Materials</Label>
                      <Input
                        id="materials"
                        name="materials"
                        value={formData.materials}
                        onChange={handleChange}
                        placeholder="e.g., Freshwater pearls, silk organza, ostrich feathers, crystals"
                      />
                      <p className="text-xs text-charcoal-400 mt-1">Leave blank if you'd like our recommendations</p>
                    </div>

                    <div>
                      <Label htmlFor="inspiration">Inspiration & Details</Label>
                      <Textarea
                        id="inspiration"
                        name="inspiration"
                        value={formData.inspiration}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Share any inspiration photos (Pinterest, Instagram), specific design elements, cultural details, or themes..."
                      />
                    </div>
                  </>
                )}

                {/* Step 2: Details */}
                {step === 2 && (
                  <>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="budget">Budget Range *</Label>
                        <select id="budget" name="budget" value={formData.budget} onChange={handleChange} required className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl focus:border-gold-500 focus:ring-2 focus:ring-gold-200 text-charcoal-900 appearance-none bg-no-repeat bg-right pr-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%2378716C\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundSize: '1rem' }}>
                          <option value="">Select budget</option>
                          <option value="50k-100k">₦50,000 - ₦100,000</option>
                          <option value="100k-200k">₦100,000 - ₦200,000</option>
                          <option value="200k-350k">₦200,000 - ₦350,000</option>
                          <option value="350k-500k">₦350,000 - ₦500,000</option>
                          <option value="500k+">₦500,000+</option>
                          <option value="usd-100-200">$100 - $200</option>
                          <option value="usd-200-400">$200 - $400</option>
                          <option value="usd-400-700">$400 - $700</option>
                          <option value="usd-700+">$700+</option>
                          <option value="flexible">Flexible - Discuss Options</option>
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="timeline">When Do You Need It? *</Label>
                        <select id="timeline" name="timeline" value={formData.timeline} onChange={handleChange} required className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl focus:border-gold-500 focus:ring-2 focus:ring-gold-200 text-charcoal-900 appearance-none bg-no-repeat bg-right pr-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%2378716C\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundSize: '1rem' }}>
                          <option value="">Select timeline</option>
                          <option value="asap">ASAP (Rush Order)</option>
                          <option value="2-weeks">2-3 Weeks</option>
                          <option value="4-weeks">4-6 Weeks</option>
                          <option value="8-weeks">2-3 Months</option>
                          <option value="3-months">3+ Months</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="headSize">Head Circumference (cm)</Label>
                        <Input
                          id="headSize"
                          name="headSize"
                          type="number"
                          value={formData.headSize}
                          onChange={handleChange}
                          placeholder="e.g., 56"
                          min="50"
                          max="65"
                        />
                        <p className="text-xs text-charcoal-400 mt-1">Measure around widest part of head</p>
                      </div>
                      <div>
                        <Label htmlFor="hairType">Hair Type / Style</Label>
                        <select id="hairType" name="hairType" value={formData.hairType} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl focus:border-gold-500 focus:ring-2 focus:ring-gold-200 text-charcoal-900 appearance-none bg-no-repeat bg-right pr-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%2378716C\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundSize: '1rem' }}>
                          <option value="">Select hair type</option>
                          <option value="short">Short / Pixie</option>
                          <option value="bob">Bob / Shoulder Length</option>
                          <option value="long-straight">Long & Straight</option>
                          <option value="long-curly">Long & Curly</option>
                          <option value="updo">Updo / Bun</option>
                          <option value="braids">Braids / Locs</option>
                          <option value="wig">Wig / Extensions</option>
                          <option value="veil">Will Wear With Veil</option>
                        </select>
                      </div>
                    </div>

                    <div className="p-4 bg-gold-50 rounded-xl border border-gold-100">
                      <h4 className="font-medium text-gold-800 mb-2 flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        What Happens Next
                      </h4>
                      <ul className="text-sm text-gold-700 space-y-1 list-disc list-inside">
                        <li>Our design team reviews your request within 24 hours</li>
                        <li>We'll contact you for a consultation (video call or WhatsApp)</li>
                        <li>Design sketches & material samples shared for approval</li>
                        <li>50% deposit to begin crafting, balance on completion</li>
                        <li>Regular progress updates with photos</li>
                      </ul>
                    </div>
                  </>
                )}

                {/* Step 3: Contact */}
                {step === 3 && (
                  <>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Abiola Adebayo" />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="abiola@example.com" />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required placeholder="+234 800 000 0000" />
                      </div>
                      <div>
                        <Label htmlFor="whatsapp">WhatsApp (Optional)</Label>
                        <Input id="whatsapp" name="whatsapp" type="tel" value={formData.whatsapp} onChange={handleChange} placeholder="+234 800 000 0000" />
                        <p className="text-xs text-charcoal-400 mt-1">If different from above</p>
                      </div>
                    </div>

                    <div className="p-4 bg-gold-50 rounded-xl border border-gold-100">
                      <h4 className="font-medium text-gold-800 mb-2 flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        Privacy Assured
                      </h4>
                      <p className="text-sm text-gold-700">Your details are used only for this custom request. We never share or sell your information.</p>
                    </div>
                  </>
                )}

                {/* Navigation */}
                <div className="flex justify-between pt-6 border-t border-cream-200">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleBack}
                    disabled={step === 1}
                    className="md:hidden"
                  >
                    Back
                  </Button>
                  <div className="flex gap-4 md:ml-auto">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleBack}
                      disabled={step === 1}
                      className="hidden md:flex"
                    >
                      Back
                    </Button>
                    {step < 3 ? (
                      <Button type="button" onClick={handleNext}>Next</Button>
                    ) : (
                      <Button type="submit" loading={isSubmitting}>Submit Request</Button>
                    )}
                  </div>
                </div>
              </form>
            </div>

            {/* Benefits */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                { icon: '🎨', title: 'Design Consultation', desc: 'One-on-one video call to refine your vision' },
                { icon: '✨', title: 'Material Samples', desc: 'See and feel fabrics, beads, feathers before crafting' },
                { icon: '📦', title: 'Worldwide Shipping', desc: 'Secure delivery to your doorstep, anywhere' },
              ].map((benefit, i) => (
                <div key={i} className="text-center p-6 bg-cream-50 rounded-2xl hover:bg-gold-50 transition-colors">
                  <span className="text-4xl mb-4 block" aria-hidden="true">{benefit.icon}</span>
                  <h3 className="font-display text-lg font-medium text-charcoal-900 mb-2">{benefit.title}</h3>
                  <p className="text-charcoal-600 text-sm">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

// Need to import React for React.Fragment
import React from 'react';