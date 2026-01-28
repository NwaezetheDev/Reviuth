"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Reviuth transformed our fraud prevention strategy. We reduced false positives by 60% while maintaining strong security. The privacy-first approach is exactly what our users demanded.",
    author: "Sarah Chen",
    role: "VP of Engineering",
    company: "TechFlow",
    image: "SC",
  },
  {
    quote:
      "Integration took us less than a day. The SDK is incredibly well-documented, and the trust scores are remarkably accurate. Our checkout abandonment dropped 25% after implementation.",
    author: "Marcus Johnson",
    role: "CTO",
    company: "Datawise",
    image: "MJ",
  },
  {
    quote:
      "As a privacy-focused company, we needed a solution that didn't compromise our values. Reviuth delivers enterprise-grade verification without storing any personal data.",
    author: "Elena Rodriguez",
    role: "Head of Security",
    company: "SecureNet",
    image: "ER",
  },
];

interface Stat {
  value: string;
  label: string;
}

const stats: Stat[] = [
  { value: "99.9%", label: "Uptime SLA" },
  { value: "<50ms", label: "Response Time" },
  { value: "10M+", label: "Events Verified Daily" },
  { value: "500+", label: "Companies Trust Us" },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      className="section-padding bg-gradient-to-br from-navy via-navy-600 to-navy"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-custom">
        {/* Stats Bar */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20 pb-16 border-b border-white/10"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="font-display text-4xl lg:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-primary-300 font-semibold text-sm uppercase tracking-wider mb-4">
            Testimonials
          </span>
          <h2
            id="testimonials-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Trusted by Security-Conscious Teams
          </h2>
          <p className="text-lg text-gray-400">
            See why engineering teams at leading companies choose Reviuth for
            their trust verification needs.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-white/10 hover:border-primary/30 transition-colors"
            >
              {/* Quote */}
              <div className="mb-6">
                <svg
                  className="w-10 h-10 text-primary/40"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <blockquote className="text-gray-300 leading-relaxed mb-6">
                {testimonial.quote}
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-semibold"
                  aria-hidden="true"
                >
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-semibold text-white">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-gray-400">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Company Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 pt-16 border-t border-white/10"
        >
          <p className="text-center text-gray-500 mb-8 text-sm uppercase tracking-wider">
            Trusted by innovative teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
            {[
              "TechFlow",
              "Datawise",
              "SecureNet",
              "CloudPeak",
              "NexusAI",
              "Quantify",
            ].map((company) => (
              <div
                key={company}
                className="text-gray-500 font-display font-semibold text-xl hover:text-gray-400 transition-colors"
              >
                {company}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
