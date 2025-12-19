'use client'

import Image from 'next/image'
import { Scale, Users, Award, TrendingUp } from 'lucide-react'

export default function About() {
  const stats = [
    { value: '30+', label: 'Years Experience', icon: Scale },
    { value: '$50B+', label: 'Transactions Closed', icon: TrendingUp },
    { value: '200+', label: 'Corporate Clients', icon: Users },
    { value: '98%', label: 'Client Retention', icon: Award },
  ]

  const values = [
    {
      title: 'Strategic Vision',
      description: 'We see beyond the immediate transaction to deliver solutions aligned with your long-term business objectives.',
    },
    {
      title: 'Proven Expertise',
      description: 'Three decades of M&A experience across industries, from mid-market to Fortune 500 transactions.',
    },
    {
      title: 'Client Partnership',
      description: 'We embed ourselves in your business, functioning as trusted advisors rather than external counsel.',
    },
  ]

  return (
    <section id="about" className="relative py-32 bg-white">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-white pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Built on decades of experience.<br />
            <span className="font-semibold text-primary-500">Driven by your success.</span>
          </h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            Morrison & Associates was founded on a simple premise: corporate legal counsel should deliver more than documents—it should drive measurable business outcomes.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center mb-32">
          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Strategic counsel for complex corporate transactions
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                For over three decades, we've guided companies through their most critical moments—mergers, acquisitions, restructurings, and transformative deals that define their trajectory. Our approach combines rigorous legal analysis with business acumen, ensuring every strategy we develop serves your broader corporate objectives.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We've closed transactions exceeding $50 billion in aggregate value, but our measure of success isn't deal size—it's the lasting impact on our clients' businesses. From multinational corporations to emerging growth companies, we bring the same commitment: sophisticated counsel delivered with clarity, efficiency, and unwavering focus on your goals.
              </p>
            </div>

            <div className="pt-8 border-t border-gray-200">
              <p className="text-gray-900 font-medium mb-3">What sets us apart:</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary-500 mt-2.5" />
                  <span>Deep industry expertise across technology, healthcare, manufacturing, and financial services</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary-500 mt-2.5" />
                  <span>Senior partner involvement on every engagement—no delegation to junior associates</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary-500 mt-2.5" />
                  <span>Transparent, value-based fee structures aligned with transaction outcomes</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Image */}
          <div className="relative lg:order-last">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/firm-overview-background-1766172873777.png"
                alt="Morrison & Associates office environment"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-72 h-72 bg-primary-500/5 rounded-lg -z-10" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-32 pb-32 border-b border-gray-200">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="text-center lg:text-left">
                <Icon className="w-8 h-8 text-primary-500 mx-auto lg:mx-0 mb-4" strokeWidth={1.5} />
                <div className="text-4xl lg:text-5xl font-light text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 font-medium tracking-wide">
                  {stat.label}
                </div>
              </div>
            )
          })}
        </div>

        {/* Values */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-light text-gray-900 mb-4 text-center">
            Our <span className="font-semibold">approach</span>
          </h3>
          <p className="text-lg text-gray-600 text-center mb-16 font-light">
            Three principles guide every engagement
          </p>

          <div className="grid md:grid-cols-3 gap-12">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary-500/10 flex items-center justify-center mx-auto mb-6">
                  <span className="text-primary-500 font-semibold text-lg">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}