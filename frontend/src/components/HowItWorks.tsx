"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface Step {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const steps: Step[] = [
  {
    number: "01",
    title: "Create Your Project",
    description:
      "Sign up and create a new project in the Reviuth dashboard. Get your API keys and configure your trust thresholds in minutes.",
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
          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Integrate Our SDK",
    description:
      "Add our lightweight SDK to your application. Choose from JavaScript, React, iOS, or Android — all with comprehensive documentation.",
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
  },
  {
    number: "03",
    title: "Send Events",
    description:
      "Track user interactions with simple function calls. Our SDK automatically collects behavioral signals while respecting privacy.",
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
  },
  {
    number: "04",
    title: "View Trust Scores",
    description:
      "Access real-time trust scores via API or dashboard. Make informed decisions about user authenticity and take action on risks.",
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
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="how-it-works"
      className="section-padding bg-white"
      aria-labelledby="how-it-works-heading"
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
            How It Works
          </span>
          <h2
            id="how-it-works-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-6"
          >
            Up and Running in Minutes
          </h2>
          <p className="text-lg text-gray-600">
            Get started with Reviuth in four simple steps. No complex setup, no
            lengthy onboarding — just fast, reliable trust verification.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line */}
          <div
            className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 -translate-y-1/2"
            aria-hidden="true"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                <div className="bg-white relative z-10">
                  {/* Step number circle */}
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-600 rounded-full flex items-center justify-center text-white font-display font-bold text-xl shadow-lg shadow-primary/25 mx-auto mb-6">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mx-auto mb-4">
                    {step.icon}
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-xl font-semibold text-navy mb-3 text-center">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Code Example */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 bg-navy rounded-2xl p-6 lg:p-8 overflow-hidden"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-4 text-gray-400 text-sm font-mono">
              Example Integration
            </span>
          </div>
          <pre className="text-sm lg:text-base overflow-x-auto">
            <code className="text-gray-300">
              <span className="text-accent">{"// Install: npm install @reviuth/sdk"}</span>
              {"\n\n"}
              <span className="text-primary-300">import</span>
              <span className="text-white">{" { Reviuth } "}</span>
              <span className="text-primary-300">from</span>
              <span className="text-green-400">{" '@reviuth/sdk'"}</span>
              <span className="text-white">;</span>
              {"\n\n"}
              <span className="text-accent">{"// Initialize with your API key"}</span>
              {"\n"}
              <span className="text-primary-300">const</span>
              <span className="text-white">{" reviuth = "}</span>
              <span className="text-primary-300">new</span>
              <span className="text-yellow-300">{" Reviuth"}</span>
              <span className="text-white">{"({ "}</span>
              {"\n"}
              <span className="text-white">{"  apiKey: "}</span>
              <span className="text-green-400">{"'your-api-key'"}</span>
              {"\n"}
              <span className="text-white">{"});"}</span>
              {"\n\n"}
              <span className="text-accent">{"// Track an event and get trust score"}</span>
              {"\n"}
              <span className="text-primary-300">const</span>
              <span className="text-white">{" result = "}</span>
              <span className="text-primary-300">await</span>
              <span className="text-white">{" reviuth."}</span>
              <span className="text-yellow-300">verify</span>
              <span className="text-white">{"({ "}</span>
              {"\n"}
              <span className="text-white">{"  event: "}</span>
              <span className="text-green-400">{"'checkout'"}</span>
              <span className="text-white">{","}</span>
              {"\n"}
              <span className="text-white">{"  sessionId: "}</span>
              <span className="text-green-400">{"'sess_123'"}</span>
              {"\n"}
              <span className="text-white">{"});"}</span>
              {"\n\n"}
              <span className="text-white">{"console."}</span>
              <span className="text-yellow-300">log</span>
              <span className="text-white">{"(result.trustScore); "}</span>
              <span className="text-accent">{"// 94.7"}</span>
            </code>
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
