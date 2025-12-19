'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Scale } from 'lucide-react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-slate-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-main-hero-1766172862469.png"
          alt="Morrison & Associates Legal Office"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-slate-900 opacity-75"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-transparent to-slate-900/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 py-20 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            {/* Small brand marker */}
            <div
              className={`inline-flex items-center gap-2 mb-8 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Scale className="w-5 h-5 text-primary-400" strokeWidth={1.5} />
              <span className="text-sm font-light tracking-wider text-slate-300 uppercase">
                Morrison & Associates
              </span>
            </div>

            {/* Main Headline */}
            <h1
              className={`text-5xl sm:text-6xl lg:text-7xl font-light text-white leading-tight mb-8 transition-all duration-1000 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Strategic legal counsel for{' '}
              <span className="font-normal text-primary-300">complex corporate transactions</span>
            </h1>

            {/* Subheadline */}
            <p
              className={`text-xl sm:text-2xl font-light text-slate-300 leading-relaxed mb-12 max-w-2xl transition-all duration-1000 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Combining decades of M&A expertise with a client-focused approach that delivers
              measurable results
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Link
                href="#pricing"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-normal text-lg rounded transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                Schedule a Consultation
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#features"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-light text-lg rounded border border-white/20 hover:border-white/30 transition-all duration-300"
              >
                Learn More
              </Link>
            </div>

            {/* Trust indicators */}
            <div
              className={`mt-16 pt-12 border-t border-white/10 transition-all duration-1000 delay-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div className="grid grid-cols-3 gap-8 max-w-2xl">
                <div>
                  <div className="text-3xl font-light text-white mb-2">30+</div>
                  <div className="text-sm font-light text-slate-400 uppercase tracking-wider">
                    Years Experience
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-light text-white mb-2">$10B+</div>
                  <div className="text-sm font-light text-slate-400 uppercase tracking-wider">
                    Transactions Closed
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-light text-white mb-2">500+</div>
                  <div className="text-sm font-light text-slate-400 uppercase tracking-wider">
                    Corporate Clients
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}