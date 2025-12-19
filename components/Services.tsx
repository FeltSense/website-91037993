'use client'

import { Scale, Briefcase, Building2, Users, TrendingUp, FileText } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

export default function Services() {
  const [activeService, setActiveService] = useState(0)

  const services = [
    {
      icon: Scale,
      title: 'Mergers & Acquisitions',
      description: 'End-to-end guidance through complex transactions, from initial strategy and due diligence to negotiation and post-merger integration.',
      features: [
        'Strategic transaction planning',
        'Comprehensive due diligence',
        'Deal structuring and negotiation',
        'Regulatory compliance and approvals'
      ]
    },
    {
      icon: Building2,
      title: 'Corporate Governance',
      description: 'Establish robust frameworks that protect stakeholder interests while enabling strategic agility in dynamic business environments.',
      features: [
        'Board advisory services',
        'Compliance program design',
        'Corporate restructuring',
        'Shareholder relations'
      ]
    },
    {
      icon: FileText,
      title: 'Securities & Capital Markets',
      description: 'Navigate the complexities of public and private offerings with counsel that balances regulatory requirements and business objectives.',
      features: [
        'IPO and secondary offerings',
        'Private placements',
        'Regulatory filings and disclosure',
        'Securities compliance'
      ]
    },
    {
      icon: Briefcase,
      title: 'Commercial Transactions',
      description: 'Sophisticated contract negotiation and drafting that anticipates challenges and protects your interests across all business relationships.',
      features: [
        'Complex contract negotiation',
        'Strategic partnership agreements',
        'Licensing and IP transactions',
        'Supply chain and distribution'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Private Equity & Venture Capital',
      description: 'Counsel for investors and portfolio companies through funding rounds, exits, and operational transitions with precision and foresight.',
      features: [
        'Fund formation and structuring',
        'Portfolio company transactions',
        'Growth equity investments',
        'Exit strategy and execution'
      ]
    },
    {
      icon: Users,
      title: 'Litigation & Dispute Resolution',
      description: 'Strategic advocacy in high-stakes commercial disputes, with a focus on efficient resolution that preserves business relationships.',
      features: [
        'Commercial litigation',
        'Arbitration and mediation',
        'Shareholder disputes',
        'Contract and fraud claims'
      ]
    }
  ]

  return (
    <section id="services" className="relative py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-sm font-semibold text-primary-500 tracking-wider uppercase mb-4">
            Practice Areas
          </h2>
          <h3 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Strategic counsel across the full spectrum of corporate law
          </h3>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            Our practice combines deep sector expertise with a pragmatic approach to complex legal challenges. 
            We deliver solutions that protect your interests while advancing your business objectives.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-32">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group cursor-pointer"
                onMouseEnter={() => setActiveService(index)}
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center group-hover:bg-primary-500 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-primary-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-500 transition-colors duration-200">
                      {service.title}
                    </h4>
                    <p className="text-gray-600 font-light leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-1 h-1 rounded-full bg-accent-500 mt-2.5" />
                          <span className="text-sm text-gray-600 font-light">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Visual Feature Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center py-20 border-t border-gray-100">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-50">
            <Image
              src="/images/practice-areas-feature-1766172870583.png"
              alt="Morrison & Associates practice areas and legal expertise"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-6">
              A proven track record in complex matters
            </h3>
            <p className="text-gray-600 font-light leading-relaxed mb-8">
              Over three decades, we&apos;ve advised on transactions totaling over $50 billion in value. 
              Our experience spans industries from technology and healthcare to manufacturing and financial services, 
              giving us the perspective to anticipate challenges and architect solutions.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl font-light text-primary-500 mb-2">$50B+</div>
                <div className="text-sm text-gray-600 font-light">Transaction value advised</div>
              </div>
              <div>
                <div className="text-4xl font-light text-primary-500 mb-2">500+</div>
                <div className="text-sm text-gray-600 font-light">Successful deals closed</div>
              </div>
              <div>
                <div className="text-4xl font-light text-primary-500 mb-2">30+</div>
                <div className="text-sm text-gray-600 font-light">Years of expertise</div>
              </div>
              <div>
                <div className="text-4xl font-light text-primary-500 mb-2">95%</div>
                <div className="text-sm text-gray-600 font-light">Client retention rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center py-20 border-t border-gray-100">
          <div className="order-2 lg:order-1">
            <h3 className="text-3xl font-light text-gray-900 mb-6">
              Client-focused approach, partner-level attention
            </h3>
            <p className="text-gray-600 font-light leading-relaxed mb-8">
              Unlike larger firms where matters are delegated to junior associates, our partners remain 
              actively engaged throughout every engagement. You receive seasoned judgment and strategic 
              thinking at every stage, backed by efficient processes that deliver exceptional value.
            </p>
            <ul className="space-y-4">
              {[
                'Direct partner involvement on all matters',
                'Transparent, predictable fee structures',
                'Rapid response times and accessibility',
                'Industry-specific expertise and insights',
                'Proactive risk identification and mitigation'
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-50 flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary-500" />
                  </div>
                  <span className="text-gray-600 font-light">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-50 order-1 lg:order-2">
            <Image
              src="/images/why-morrison-feature-1766172881385.png"
              alt="Morrison & Associates client-focused legal approach"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}