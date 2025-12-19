'use client'

import { Check, Shield, Users, Zap } from 'lucide-react'

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 mb-6">
            <Zap className="w-4 h-4 text-primary-600" />
            <span className="text-sm font-medium text-primary-700">Limited Early Access</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Reserve Your Spot
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            Join forward-thinking business leaders who secure premier legal counsel before complex challenges arise.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="relative bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary-200">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500"></div>
            
            <div className="p-10 lg:p-12">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">Founding Member Access</h3>
                  <p className="text-sm text-gray-600 font-light">One-time reservation fee</p>
                </div>
                <div className="text-right">
                  <div className="text-5xl font-light text-gray-900">$29</div>
                </div>
              </div>

              <div className="space-y-4 mb-10">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 text-primary-600" strokeWidth={3} />
                  </div>
                  <span className="text-gray-700 font-light leading-relaxed">Priority access to M&A transaction expertise</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 text-primary-600" strokeWidth={3} />
                  </div>
                  <span className="text-gray-700 font-light leading-relaxed">Complimentary initial strategic consultation</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 text-primary-600" strokeWidth={3} />
                  </div>
                  <span className="text-gray-700 font-light leading-relaxed">Preferred rate lock for all future engagements</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 text-primary-600" strokeWidth={3} />
                  </div>
                  <span className="text-gray-700 font-light leading-relaxed">Quarterly legal insights and market updates</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 text-primary-600" strokeWidth={3} />
                  </div>
                  <span className="text-gray-700 font-light leading-relaxed">Invitation to exclusive client roundtables</span>
                </div>
              </div>

              <a
                href={process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK_URL || '#contact'}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-primary-600 text-white text-center py-4 px-8 rounded-lg font-medium transition-all duration-200 hover:bg-primary-700 hover:shadow-md active:scale-[0.98]"
              >
                Reserve Your Spot for $29
              </a>

              <div className="mt-6 flex items-center justify-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span className="font-light">Secure payment powered by Stripe</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-primary-600" />
                  <span className="text-gray-600 font-light">
                    Join <span className="font-semibold text-gray-900">150+</span> business leaders
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 font-light mt-8 leading-relaxed">
            Limited founding member spots available. Fee fully credited toward your first engagement.
          </p>
        </div>
      </div>
    </section>
  )
}