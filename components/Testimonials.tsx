'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Morrison & Associates navigated our $340M acquisition with exceptional strategic insight. Their ability to anticipate regulatory challenges and structure the deal efficiently saved us months of negotiation time. This is the caliber of counsel that transforms complex transactions into competitive advantages.",
      author: "Richard Chen",
      role: "CEO, TechVentures Group",
      image: "/images/testimonial-client-testimonials-0-1766172853118.jpg",
      rating: 5
    },
    {
      quote: "When our board faced a critical merger decision, Morrison & Associates provided the strategic clarity we needed. Their due diligence uncovered risks others missed, and their negotiation expertise secured terms that exceeded our initial expectations. They don't just practice law—they architect business outcomes.",
      author: "Patricia Williamson",
      role: "General Counsel, Northbridge Capital",
      image: "/images/testimonial-client-testimonials-0-1766172854378.jpg",
      rating: 5
    },
    {
      quote: "The firm's expertise in cross-border M&A proved invaluable during our European expansion. Morrison & Associates coordinated seamlessly across jurisdictions, delivering practical solutions to intricate regulatory frameworks. Their counsel gave our leadership team confidence to execute on schedule and budget.",
      author: "David Okonkwo",
      role: "CFO, Silverstone Industries",
      image: "/images/testimonial-client-testimonials-0-1766172855282.jpg",
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-20">
          <h2 className="text-4xl font-semibold text-gray-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-lg text-secondary-500 font-light">
            Trusted by executives and boards navigating their most consequential transactions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-lg transition-all duration-300 hover:shadow-md"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-primary-500 text-primary-500"
                  />
                ))}
              </div>

              <blockquote className="text-gray-700 leading-relaxed mb-8 font-light">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-secondary-500 font-light">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}