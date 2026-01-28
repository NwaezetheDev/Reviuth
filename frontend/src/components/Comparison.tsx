"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface Benefit {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlight: string;
}

const benefits: Benefit[] = [
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
    title: "Privacy-First Architecture",
    description:
      "Unlike traditional solutions that store PII, Reviuth analyzes behavioral patterns without ever collecting personal data. GDPR, CCPA, and SOC 2 compliant by design.",
    highlight: "Zero PII Storage",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    title: "Robust Trust Signals",
    description:
      "Our ML-powered engine analyzes 200+ behavioral signals in real-time. Detect bots, fraud, and suspicious activity with 99.7% accuracy rate.",
    highlight: "99.7% Accuracy",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    title: "Lightning-Fast Integration",
    description:
      "Drop-in SDKs for all major platforms. Most teams integrate in under 30 minutes. No complex configuration, no DevOps overhead.",
    highlight: "<30 Min Setup",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      </svg>
    ),
    title: "Developer-Centric Tools",
    description:
      "Comprehensive REST API, webhooks, TypeScript types, and testing sandbox. Built by developers, for developers.",
    highlight: "Full API Access",
  },
];

export default function Comparison() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="comparison-heading"
    >
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Why Reviuth
          </span>
          <h2
            id="comparison-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-6"
          >
            The Smarter Way to Verify Trust
          </h2>
          <p className="text-lg text-gray-600">
            Traditional fraud prevention forces you to choose between security
            and privacy. Reviuth eliminates that trade-off.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-gray-50 rounded-2xl p-6 lg:p-8 hover:bg-gradient-to-br hover:from-primary/5 hover:to-accent/5 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  {benefit.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-display text-xl font-semibold text-navy">
                      {benefit.title}
                    </h3>
                    <span className="text-xs font-semibold px-2 py-1 bg-primary/10 text-primary rounded-full">
                      {benefit.highlight}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-gray-50 rounded-2xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full" role="table">
              <thead>
                <tr className="bg-navy text-white">
                  <th
                    scope="col"
                    className="text-left p-4 lg:p-6 font-display font-semibold"
                  >
                    Feature
                  </th>
                  <th
                    scope="col"
                    className="text-center p-4 lg:p-6 font-display font-semibold bg-primary"
                  >
                    Reviuth
                  </th>
                  <th
                    scope="col"
                    className="text-center p-4 lg:p-6 font-display font-semibold"
                  >
                    Traditional Solutions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  {
                    feature: "PII Required",
                    reviuth: "No",
                    traditional: "Yes",
                  },
                  {
                    feature: "GDPR Compliant",
                    reviuth: "Built-in",
                    traditional: "Additional Setup",
                  },
                  {
                    feature: "Integration Time",
                    reviuth: "< 30 minutes",
                    traditional: "Days to Weeks",
                  },
                  {
                    feature: "Real-time Analysis",
                    reviuth: "< 50ms",
                    traditional: "200-500ms",
                  },
                  {
                    feature: "Behavioral Signals",
                    reviuth: "200+",
                    traditional: "50-100",
                  },
                  {
                    feature: "Developer SDK",
                    reviuth: "All Platforms",
                    traditional: "Limited",
                  },
                ].map((row, index) => (
                  <tr key={row.feature} className="bg-white hover:bg-gray-50">
                    <td className="p-4 lg:p-6 text-navy font-medium">
                      {row.feature}
                    </td>
                    <td className="p-4 lg:p-6 text-center">
                      <span className="inline-flex items-center gap-2 text-primary font-semibold">
                        {row.reviuth === "No" || row.reviuth === "Built-in" ? (
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        ) : null}
                        {row.reviuth}
                      </span>
                    </td>
                    <td className="p-4 lg:p-6 text-center text-gray-500">
                      {row.traditional === "Yes" ? (
                        <span className="inline-flex items-center gap-2 text-red-500">
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                          {row.traditional}
                        </span>
                      ) : (
                        row.traditional
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
