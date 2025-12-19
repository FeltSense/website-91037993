'use client';

import Link from 'next/link';

export default function CTA() {
  return (
    <section id="cta" className="relative py-32 overflow-hidden">
      {/* Solid background with subtle overlay */}
      <div className="absolute inset-0 bg-primary-500" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-accent-500/30 to-primary-500 opacity-90" />
      
      {/* Content */}
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6 tracking-tight">
          Strategic Legal Counsel for{' '}
          <span className="font-semibold">Your Next Transaction</span>
        </h2>
        
        <p className="text-lg md:text-xl text-white/90 font-light max-w-2xl mx-auto mb-12 leading-relaxed">
          Complex corporate matters demand experienced advisors who understand both legal intricacies and business outcomes. Let's discuss how we can support your objectives.
        </p>
        
        <Link
          href="#pricing"
          className="inline-flex items-center justify-center px-10 py-5 text-base md:text-lg font-medium text-primary-500 bg-white rounded-md shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
        >
          Schedule a Consultation
        </Link>
        
        <p className="mt-8 text-sm text-white/70 font-light">
          Initial consultation • No obligation • Confidential discussion
        </p>
      </div>
    </section>
  );
}