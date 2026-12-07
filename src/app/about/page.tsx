'use client';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-20 md:pt-24">
        {/* Hero */}
        <section className="py-16 md:py-24 bg-cream-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-100 text-gold-700 text-sm font-medium mb-6 tracking-wide uppercase">
              Our Story
            </span>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-medium text-charcoal-900 leading-tight tracking-tight mb-6">
              Crafted with Heritage,<br />
              <span className="text-gold-500">Designed for You</span>
            </h1>
            <p className="text-lg md:text-xl text-charcoal-600 leading-relaxed max-w-3xl mx-auto">
              ABI-FANTASY was born from a passion for preserving the art of millinery while creating pieces that speak to the modern bride.
            </p>
          </div>
        </section>

        {/* Story Sections */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 space-y-16 md:space-y-24">
            {/* Founding Story */}
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream-100">
                <div className="absolute inset-0 flex items-center justify-center text-charcoal-300">
                  <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-charcoal-900 mb-6 leading-tight">
                  The Beginning
                </h2>
                <div className="space-y-4 text-charcoal-600 leading-relaxed">
                  <p>
                    Founded in 2019 in Lagos, Nigeria, ABI-FANTASY began as a small atelier in founder Abiola's home studio.
                    What started as a personal passion for creating headpieces for friends' weddings quickly blossomed into a beloved brand.
                  </p>
                  <p>
                    Abiola, a trained milliner with a background in fashion design, recognized a gap in the market for bridal accessories
                    that honored Nigerian cultural aesthetics while embracing contemporary global trends. She set out to bridge that gap.
                  </p>
                  <p>
                    The name "ABI-FANTASY" combines her name with the dreamlike quality she wants every bride to feel —
                    a fantasy brought to life through meticulous craftsmanship.
                  </p>
                </div>
              </div>
            </div>

            {/* Craftsmanship */}
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-charcoal-900 mb-6 leading-tight">
                  Artisanal Craftsmanship
                </h2>
                <div className="space-y-4 text-charcoal-600 leading-relaxed">
                  <p>
                    Every ABI-FANTASY piece is handcrafted by our team of skilled artisans in our Lagos workshop.
                    Our milliners have honed their craft over decades, many learning from family traditions passed down through generations.
                  </p>
                  <p>
                    We source materials with intention — freshwater pearls from sustainable farms, ethically sourced feathers,
                    hand-dyed silk ribbons, and Swarovski crystals. Each element is chosen for its quality, beauty, and story.
                  </p>
                  <p>
                    A single fascinator can take 8-12 hours to create. Custom pieces may require weeks of design consultation,
                    prototyping, and refinement. We believe true luxury lies in the time and care invested in each creation.
                  </p>
                </div>
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream-100">
                <div className="absolute inset-0 flex items-center justify-center text-charcoal-300">
                  <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Values */}
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream-100">
                <div className="absolute inset-0 flex items-center justify-center text-charcoal-300">
                  <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-charcoal-900 mb-6 leading-tight">
                  Our Values
                </h2>
                <div className="space-y-6">
                  {[
                    { title: 'Authenticity', desc: 'We honor traditional millinery techniques while innovating for the modern bride.' },
                    { title: 'Sustainability', desc: 'Ethical sourcing, minimal waste, and pieces designed to be treasured for generations.' },
                    { title: 'Inclusivity', desc: 'Bridal beauty knows no size, shape, or background. We design for every bride.' },
                    { title: 'Excellence', desc: 'Uncompromising quality in every stitch, bead, and feather — no shortcuts, ever.' },
                  ].map((value, i) => (
                    <div key={i} className="flex gap-4 p-4 bg-cream-50 rounded-xl hover:bg-gold-50 transition-colors">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center">
                        <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-medium text-charcoal-900">{value.title}</h3>
                        <p className="text-charcoal-600 mt-1">{value.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team / Founder */}
        <section className="py-16 md:py-24 bg-charcoal-900">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-medium text-white mb-4">
                Meet Our Founder
              </h2>
              <p className="text-charcoal-300 max-w-2xl mx-auto">
                The visionary behind ABI-FANTASY's ethereal aesthetic.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden bg-charcoal-800">
                  <div className="absolute inset-0 flex items-center justify-center text-charcoal-600">
                    <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
                <h3 className="font-display text-2xl font-medium text-white mb-1">Abiola Adebayo</h3>
                <p className="text-gold-400 mb-4">Founder & Creative Director</p>
                <p className="text-charcoal-300 text-sm">
                  With 15+ years in millinery and fashion design, Abiola blends traditional Nigerian aesthetics with contemporary bridal trends.
                </p>
              </div>

              <div className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden bg-charcoal-800">
                  <div className="absolute inset-0 flex items-center justify-center text-charcoal-600">
                    <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
                <h3 className="font-display text-2xl font-medium text-white mb-1">Team of Artisans</h3>
                <p className="text-gold-400 mb-4">Master Milliners</p>
                <p className="text-charcoal-300 text-sm">
                  Our dedicated team of 8 artisans brings decades of combined experience in handcrafting luxury headpieces.
                </p>
              </div>

              <div className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden bg-charcoal-800">
                  <div className="absolute inset-0 flex items-center justify-center text-charcoal-600">
                    <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
                <h3 className="font-display text-2xl font-medium text-white mb-1">Design Consultants</h3>
                <p className="text-gold-400 mb-4">Custom Specialists</p>
                <p className="text-charcoal-300 text-sm">
                  Our consultants work one-on-one with brides to bring their unique visions to life through bespoke design.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 bg-gold-500">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-medium text-white mb-4">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-gold-100 mb-8 max-w-xl mx-auto">
              Whether you're browsing our collections or dreaming of a custom piece, we're here to make your bridal vision a reality.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="/catalog" className="px-8 py-3.5 bg-white text-gold-600 font-medium rounded-lg hover:bg-gold-50 transition-colors">
                Shop Collections
              </a>
              <a href="/custom" className="px-8 py-3.5 border-2 border-white text-white font-medium rounded-lg hover:bg-white/10 transition-colors">
                Start Custom Design
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}