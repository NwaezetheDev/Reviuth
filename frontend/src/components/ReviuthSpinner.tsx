"use client";

import { CSSProperties } from "react";

/**
 * ReviuthSpinner - A branded loading indicator component
 *
 * @description A reusable loading spinner based on the Reviuth logo.
 * Features smooth CSS animations that preserve brand colors and can be
 * customized via props.
 *
 * @example
 * // Basic usage
 * <ReviuthSpinner />
 *
 * @example
 * // Custom size and speed
 * <ReviuthSpinner size={64} speed={1.5} />
 *
 * @example
 * // With additional className
 * <ReviuthSpinner className="my-custom-class" />
 */

export interface ReviuthSpinnerProps {
  /** Size of the spinner in pixels (width and height) */
  size?: number;
  /** Animation duration in seconds (lower = faster) */
  speed?: number;
  /** Additional CSS class names */
  className?: string;
  /** Custom inline styles */
  style?: CSSProperties;
}

// Brand colors from the Reviuth logo
const COLORS = {
  blue: "#0E6CAC",
  darkBlue: "#0A3670",
  green: "#479D4D",
  teal: "#238C6A",
  navy: "#072A60",
  lightGreen: "#54BF84",
  mediumBlue: "#0D6AAC",
  accentBlue: "#0C589D",
} as const;

export default function ReviuthSpinner({
  size = 48,
  speed = 2,
  className = "",
  style = {},
}: ReviuthSpinnerProps) {
  // Unique ID for gradient definitions to avoid conflicts
  const gradientId = `reviuth-gradient-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label="Loading"
      className={className}
      style={{
        ...style,
        display: "inline-block",
        verticalAlign: "middle",
      }}
    >
      <defs>
        {/* Gradient for smooth color transitions */}
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={COLORS.blue} />
          <stop offset="25%" stopColor={COLORS.teal} />
          <stop offset="50%" stopColor={COLORS.green} />
          <stop offset="75%" stopColor={COLORS.lightGreen} />
          <stop offset="100%" stopColor={COLORS.blue} />
        </linearGradient>
      </defs>

      <style>
        {`
          @keyframes reviuth-spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
          
          @keyframes reviuth-pulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.7;
            }
          }
          
          @keyframes reviuth-dash {
            0% {
              stroke-dashoffset: 283;
            }
            50% {
              stroke-dashoffset: 70;
            }
            100% {
              stroke-dashoffset: 283;
            }
          }
          
          .reviuth-spinner-group {
            transform-origin: 50% 50%;
            animation: reviuth-spin ${speed}s linear infinite;
          }
          
          .reviuth-spinner-track {
            opacity: 0.15;
          }
          
          .reviuth-spinner-arc {
            stroke-dasharray: 283;
            stroke-dashoffset: 70;
            animation: reviuth-dash ${speed * 1.5}s ease-in-out infinite;
          }
          
          .reviuth-segment {
            animation: reviuth-pulse ${speed * 0.75}s ease-in-out infinite;
          }
          
          .reviuth-segment-1 { animation-delay: 0s; }
          .reviuth-segment-2 { animation-delay: ${speed * 0.1}s; }
          .reviuth-segment-3 { animation-delay: ${speed * 0.2}s; }
          .reviuth-segment-4 { animation-delay: ${speed * 0.3}s; }
          .reviuth-segment-5 { animation-delay: ${speed * 0.4}s; }
          .reviuth-segment-6 { animation-delay: ${speed * 0.5}s; }
        `}
      </style>

      {/* Background track circle */}
      <circle
        className="reviuth-spinner-track"
        cx="50"
        cy="50"
        r="45"
        fill="none"
        stroke={COLORS.navy}
        strokeWidth="6"
      />

      {/* Animated spinner group */}
      <g className="reviuth-spinner-group">
        {/* Main spinning arc with gradient */}
        <circle
          className="reviuth-spinner-arc"
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Brand-colored segments for visual interest */}
        <g>
          {/* Blue segment */}
          <path
            className="reviuth-segment reviuth-segment-1"
            d="M50 8 A42 42 0 0 1 85 35"
            fill="none"
            stroke={COLORS.blue}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* Teal segment */}
          <path
            className="reviuth-segment reviuth-segment-2"
            d="M88 50 A42 42 0 0 1 75 80"
            fill="none"
            stroke={COLORS.teal}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Green segment */}
          <path
            className="reviuth-segment reviuth-segment-3"
            d="M65 88 A42 42 0 0 1 30 85"
            fill="none"
            stroke={COLORS.green}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* Light green segment */}
          <path
            className="reviuth-segment reviuth-segment-4"
            d="M18 70 A42 42 0 0 1 10 45"
            fill="none"
            stroke={COLORS.lightGreen}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.75"
          />

          {/* Dark blue segment */}
          <path
            className="reviuth-segment reviuth-segment-5"
            d="M15 30 A42 42 0 0 1 35 12"
            fill="none"
            stroke={COLORS.darkBlue}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>

        {/* Center decorative element - simplified Reviuth icon */}
        <g transform="translate(50, 50)">
          {/* Inner circular swoosh */}
          <path
            className="reviuth-segment reviuth-segment-6"
            d="M-12 -8 Q-8 -15 0 -15 Q12 -15 15 -5 Q18 5 10 12 Q5 16 -5 14 Q-15 10 -12 -8"
            fill={COLORS.blue}
            opacity="0.9"
          />
          <path
            d="M-8 -5 Q-5 -10 2 -10 Q10 -10 12 -2 Q14 6 6 10 Q2 12 -4 10 Q-12 6 -8 -5"
            fill={COLORS.teal}
            opacity="0.85"
          />
          <path
            d="M-4 -2 Q-2 -6 3 -6 Q8 -6 9 0 Q10 5 4 7 Q1 8 -2 6 Q-7 3 -4 -2"
            fill={COLORS.green}
            opacity="0.8"
          />
        </g>
      </g>
    </svg>
  );
}

/**
 * ReviuthSpinnerInline - A smaller inline variant for buttons and text
 */
export function ReviuthSpinnerInline({
  size = 16,
  speed = 1.5,
  className = "",
}: Omit<ReviuthSpinnerProps, "style">) {
  return (
    <ReviuthSpinner
      size={size}
      speed={speed}
      className={className}
      style={{ marginRight: 8 }}
    />
  );
}

/**
 * ReviuthSpinnerOverlay - A full-screen loading overlay with spinner
 */
export function ReviuthSpinnerOverlay({
  size = 64,
  speed = 2,
  message = "Loading...",
}: ReviuthSpinnerProps & { message?: string }) {
  return (
    <div
      role="alert"
      aria-busy="true"
      aria-label={message}
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(4px)",
        zIndex: 9999,
      }}
    >
      <ReviuthSpinner size={size} speed={speed} />
      {message && (
        <p
          style={{
            marginTop: 16,
            fontSize: 14,
            fontWeight: 500,
            color: COLORS.navy,
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}
