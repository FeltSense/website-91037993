'use client';

import { Scale, TrendingUp, Building2, FileText, Users, Briefcase } from 'lucide-react';

interface CaseStudy {
  icon: React.ElementType;
  category: string;
  title: string;
  description: string;
  metrics: string;
}

const caseStudies: CaseStudy[] = [
  {
    icon: TrendingUp,
    category: 'Mergers & Acquisitions',
    title: 'Cross-Border Technology Acquisition',
    description: 'Advised multinational corporation on $450M acquisition of European SaaS platform, navigating complex regulatory approvals across three jurisdictions.',
    metrics: '$450M Transaction Value'
  },
  {
    icon: Building2,
    category: 'Corporate Restructuring',
    title: 'Fortune 500 Divestiture',
    description: 'Structured and executed strategic divestiture of underperforming business unit, achieving optimal valuation and seamless operational transition.',
    metrics: '18-Month Process'
  },
  {
    icon: Scale,
    category: 'Securities & Compliance',
    title: 'IPO Preparation & Execution',
    description: 'Led legal strategy for technology company\'s successful public offering, ensuring full regulatory compliance and protecting stakeholder interests.',
    metrics: '$2.1B Market Cap'
  },
  {
    icon: FileText,
    category: 'Contract Negotiation',
    title: 'Strategic Partnership Agreement',
    description: 'Negotiated landmark joint venture between industry leaders, balancing competitive interests while creating sustainable growth framework.',
    metrics: '10-Year Partnership'
  },
  {
    icon: Users,
    category: 'Shareholder Disputes',
    title: 'Private Equity Resolution',
    description: 'Resolved complex multi-party shareholder dispute through strategic mediation, preserving business value and maintaining operational continuity.',
    metrics: '90-Day Resolution'
  },
  {
    icon: Briefcase,
    category: 'Mergers & Acquisitions',
    title: 'Healthcare System Consolidation',
    description: 'Facilitated merger of regional healthcare networks, addressing antitrust concerns and coordinating multi-stakeholder approval process.',
    metrics: '$830M Combined Assets'
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-20">
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Our Work
          </h2>
          <p className="text-lg text-secondary-500 font-light leading-relaxed">
            A selection of complex transactions and strategic matters where Morrison & Associates delivered exceptional outcomes for our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-8 hover:border-primary-500 transition-all duration-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300">
                  <study.icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-medium text-accent-500 tracking-wide uppercase">
                  {study.category}
                </span>
              </div>

              <h3 className="text-xl font-normal text-gray-900 mb-4 group-hover:text-primary-500 transition-colors duration-300">
                {study.title}
              </h3>

              <p className="text-secondary-500 font-light leading-relaxed mb-6">
                {study.description}
              </p>

              <div className="pt-6 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-900">
                  {study.metrics}
                </p>
              </div>

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary-500/20 pointer-events-none transition-colors duration-300"></div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-secondary-500 font-light mb-8">
            These case studies represent a fraction of our portfolio. Actual client names and specific details are confidential.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary-500 text-white font-normal hover:bg-accent-500 transition-colors duration-300"
          >
            Discuss Your Matter
          </a>
        </div>
      </div>
    </section>
  );
}