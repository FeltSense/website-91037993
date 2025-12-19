'use client'

import { Scale, Shield, Users, TrendingUp, Lock, FileCheck } from 'lucide-react'
import Image from 'next/image'

export default function Features() {
  const features = [
    {
      icon: TrendingUp,
      title: 'Proven M&A Excellence',
      description: 'Track record of successful billion-dollar transactions across industries, delivering strategic value at every stage of the deal lifecycle.'
    },
    {
      icon: Scale,
      title: 'Securities Law Mastery',
      description: 'Deep expertise in securities law and regulatory compliance, ensuring your transactions meet the highest standards of legal rigor.'
    },
    {
      icon: Users,
      title: 'Partner-Level Attention',
      description: 'Work directly with experienced partners who bring decades of expertise to your most critical matters—no delegation to junior associates.'
    },
    {
      icon: Lock,
      title: 'Trusted Advisory',
      description: 'Confidential relationships with Fortune 500 companies built on trust, discretion, and consistently exceptional outcomes.'
    },
    {
      icon: Shield,
      title: 'Results-Driven Efficiency',
      description: 'Strategic approach that maximizes value while minimizing risk, delivering measurable results without unnecessary complexity.'
    },
    {
      icon: FileCheck,
      title: 'Comprehensive Governance',
      description: 'Holistic corporate governance and risk management guidance that protects your interests and positions you for long-term success.'
    }
  ]

  return (
    <section id="features" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Why Choose Morrison & Associates
          </h2>
          <p className="text-lg text-secondary-500 font-light">
            Strategic legal counsel backed by proven expertise and unwavering commitment to your success
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-8 rounded-sm border border-gray-100 bg-white hover:shadow-md transition-all duration-300 hover:border-primary-500/20"
              >
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-sm bg-primary-500/10 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-primary-500" strokeWidth={1.5} />
                  </div>
                </div>
                <h3 className="text-xl font-normal text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-96 lg:h-[500px] rounded-sm overflow-hidden">
            <Image
              src="/images/practice-areas-feature-1766172860509.png"
              alt="Morrison & Associates legal team in consultation"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-6">
              Experience That Delivers Results
            </h3>
            <p className="text-lg text-gray-600 font-light leading-relaxed mb-6">
              Our approach combines sophisticated legal analysis with practical business judgment. We don't just identify issues—we architect solutions that advance your strategic objectives.
            </p>
            <p className="text-lg text-gray-600 font-light leading-relaxed mb-8">
              From complex cross-border acquisitions to sensitive regulatory matters, our team brings clarity and confidence to your most consequential decisions.
            </p>
            <div className="flex items-center gap-8 pt-6 border-t border-gray-200">
              <div>
                <div className="text-4xl font-light text-primary-500 mb-1">40+</div>
                <div className="text-sm text-secondary-500 font-light">Years Combined Experience</div>
              </div>
              <div>
                <div className="text-4xl font-light text-primary-500 mb-1">$50B+</div>
                <div className="text-sm text-secondary-500 font-light">Transaction Value</div>
              </div>
              <div>
                <div className="text-4xl font-light text-primary-500 mb-1">200+</div>
                <div className="text-sm text-secondary-500 font-light">Successful Closings</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}