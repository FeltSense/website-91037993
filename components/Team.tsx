'use client'

import { useState } from 'react'
import { Linkedin, Mail } from 'lucide-react'

interface TeamMember {
  name: string
  role: string
  specialty: string
  bio: string
  credentials: string[]
  email: string
  linkedin: string
}

const teamMembers: TeamMember[] = [
  {
    name: "Margaret Morrison",
    role: "Managing Partner",
    specialty: "M&A & Corporate Transactions",
    bio: "Margaret leads complex cross-border transactions with precision and strategic insight. Over 25 years, she has guided Fortune 500 companies through acquisitions exceeding $50 billion in aggregate value.",
    credentials: ["J.D., Yale Law School", "Former GC, Nexus Capital", "Board Member, Corporate Counsel Association"],
    email: "m.morrison@example.com",
    linkedin: "#"
  },
  {
    name: "David Chen",
    role: "Senior Partner",
    specialty: "Private Equity & Capital Markets",
    bio: "David structures sophisticated investment vehicles and capital raises for institutional investors. His expertise spans venture capital, growth equity, and leveraged buyouts across multiple sectors.",
    credentials: ["J.D., Stanford Law School", "M.B.A., Wharton", "20+ Years Big Law Experience"],
    email: "d.chen@example.com",
    linkedin: "#"
  },
  {
    name: "Sarah Williams",
    role: "Partner",
    specialty: "Corporate Governance & Compliance",
    bio: "Sarah advises boards and executive teams on governance frameworks, fiduciary duties, and regulatory compliance. She has navigated clients through complex SEC investigations and corporate restructurings.",
    credentials: ["J.D., Harvard Law School", "Former SEC Attorney", "Certified Compliance Professional"],
    email: "s.williams@example.com",
    linkedin: "#"
  },
  {
    name: "Robert Singh",
    role: "Partner",
    specialty: "Technology Transactions & IP",
    bio: "Robert structures technology licensing agreements, strategic partnerships, and patent portfolios for high-growth tech companies. He has closed over 200 transactions in software, SaaS, and emerging technologies.",
    credentials: ["J.D., UC Berkeley", "B.S. Computer Science, MIT", "Patent Attorney Registered"],
    email: "r.singh@example.com",
    linkedin: "#"
  },
  {
    name: "Jennifer Anderson",
    role: "Counsel",
    specialty: "Securities & Regulatory",
    bio: "Jennifer manages public offerings, private placements, and ongoing SEC compliance for public companies. Her regulatory expertise ensures clients navigate complex capital markets with confidence.",
    credentials: ["J.D., Columbia Law School", "Former Investment Banking Analyst", "Series 7 & 63 Licensed"],
    email: "j.anderson@example.com",
    linkedin: "#"
  },
  {
    name: "Michael Torres",
    role: "Counsel",
    specialty: "Commercial Contracts & Litigation",
    bio: "Michael negotiates high-stakes commercial agreements and resolves complex business disputes. His litigation background brings strategic advantage to contract negotiations and risk mitigation.",
    credentials: ["J.D., Northwestern Law", "Trial Attorney, 50+ Cases", "Certified Mediator"],
    email: "m.torres@example.com",
    linkedin: "#"
  }
]

export default function Team() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)

  return (
    <section id="team" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-5xl font-light text-gray-900 mb-6">
            Leadership Built on
            <span className="block font-semibold text-primary-500 mt-2">Decades of Excellence</span>
          </h2>
          <p className="text-xl text-secondary-500 font-light leading-relaxed">
            Our team combines elite legal credentials with real-world business acumen. We have advised on transactions across industries, from emerging startups to multinational corporations, delivering strategic counsel that drives measurable outcomes.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {teamMembers.map((member, index) => (
            <button
              key={index}
              onClick={() => setSelectedMember(member)}
              className="group text-left bg-gray-50 p-8 transition-all duration-300 hover:bg-primary-500 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              {/* Initials Avatar */}
              <div className="w-20 h-20 bg-primary-500 group-hover:bg-white mb-6 flex items-center justify-center transition-colors duration-300">
                <span className="text-2xl font-light text-white group-hover:text-primary-500 transition-colors duration-300">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-2 group-hover:text-white transition-colors duration-300">
                {member.name}
              </h3>
              <p className="text-sm font-medium text-primary-500 mb-3 group-hover:text-primary-100 transition-colors duration-300">
                {member.role}
              </p>
              <p className="text-base text-secondary-500 font-light group-hover:text-white/90 transition-colors duration-300">
                {member.specialty}
              </p>

              <div className="mt-6 flex items-center text-sm text-primary-500 group-hover:text-white font-medium transition-colors duration-300">
                View Profile
                <svg className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="grid md:grid-cols-4 gap-8 py-16 border-t border-gray-200">
          <div>
            <div className="text-5xl font-light text-primary-500 mb-2">125+</div>
            <div className="text-sm text-secondary-500 font-light">Years Combined Experience</div>
          </div>
          <div>
            <div className="text-5xl font-light text-primary-500 mb-2">$50B+</div>
            <div className="text-sm text-secondary-500 font-light">In Transaction Value</div>
          </div>
          <div>
            <div className="text-5xl font-light text-primary-500 mb-2">500+</div>
            <div className="text-sm text-secondary-500 font-light">Deals Closed</div>
          </div>
          <div>
            <div className="text-5xl font-light text-primary-500 mb-2">98%</div>
            <div className="text-sm text-secondary-500 font-light">Client Retention Rate</div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedMember && (
        <div 
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6 backdrop-blur-sm"
          onClick={() => setSelectedMember(null)}
        >
          <div 
            className="bg-white max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-12">
              {/* Close Button */}
              <button
                onClick={() => setSelectedMember(null)}
                className="float-right text-secondary-500 hover:text-gray-900 transition-colors duration-200"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Avatar */}
              <div className="w-24 h-24 bg-primary-500 mb-8 flex items-center justify-center">
                <span className="text-4xl font-light text-white">
                  {selectedMember.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-4xl font-semibold text-gray-900 mb-3">
                {selectedMember.name}
              </h3>
              <p className="text-lg font-medium text-primary-500 mb-2">
                {selectedMember.role}
              </p>
              <p className="text-base text-secondary-500 mb-8">
                {selectedMember.specialty}
              </p>

              <div className="space-y-8">
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
                    Background
                  </h4>
                  <p className="text-base text-secondary-500 font-light leading-relaxed">
                    {selectedMember.bio}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
                    Credentials
                  </h4>
                  <ul className="space-y-2">
                    {selectedMember.credentials.map((credential, idx) => (
                      <li key={idx} className="text-base text-secondary-500 font-light flex items-start">
                        <span className="text-primary-500 mr-3 mt-1.5">•</span>
                        {credential}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact */}
                <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                  <a
                    href={`mailto:${selectedMember.email}`}
                    className="flex items-center gap-2 text-sm text-primary-500 hover:text-primary-600 font-medium transition-colors duration-200"
                  >
                    <Mail className="w-5 h-5" />
                    Email
                  </a>
                  <a
                    href={selectedMember.linkedin}
                    className="flex items-center gap-2 text-sm text-primary-500 hover:text-primary-600 font-medium transition-colors duration-200"
                  >
                    <Linkedin className="w-5 h-5" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}