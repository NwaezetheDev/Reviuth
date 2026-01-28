"use client";

import { CSSProperties } from "react";

/**
 * ReviuthLogoSpinner - A loading indicator using the actual Reviuth logo mark
 *
 * @description This spinner uses a simplified version of the Reviuth logo's
 * circular swoosh design. The logo rotates smoothly while individual
 * segments pulse to create an engaging loading effect.
 *
 * @example
 * // Basic usage
 * <ReviuthLogoSpinner />
 *
 * @example
 * // Custom size and speed
 * <ReviuthLogoSpinner size={80} speed={1.5} />
 */

export interface ReviuthLogoSpinnerProps {
  /** Size of the spinner in pixels (width and height) */
  size?: number;
  /** Animation duration in seconds (lower = faster) */
  speed?: number;
  /** Additional CSS class names */
  className?: string;
  /** Custom inline styles */
  style?: CSSProperties;
}

export default function ReviuthLogoSpinner({
  size = 48,
  speed = 2,
  className = "",
  style = {},
}: ReviuthLogoSpinnerProps) {
  return (
    <svg
      viewBox="0 0 512 512"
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
      <style>
        {`
          @keyframes logoSpin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes segmentPulse1 {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(0.98); }
          }
          
          @keyframes segmentPulse2 {
            0%, 100% { opacity: 0.95; transform: scale(1); }
            50% { opacity: 0.55; transform: scale(0.97); }
          }
          
          @keyframes segmentPulse3 {
            0%, 100% { opacity: 0.9; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(0.96); }
          }
          
          .logo-spinner-container {
            transform-origin: 256px 256px;
            animation: logoSpin ${speed}s linear infinite;
          }
          
          .segment-blue {
            transform-origin: 256px 256px;
            animation: segmentPulse1 ${speed * 0.8}s ease-in-out infinite;
          }
          
          .segment-dark-blue {
            transform-origin: 256px 256px;
            animation: segmentPulse2 ${speed * 0.8}s ease-in-out infinite;
            animation-delay: ${speed * 0.15}s;
          }
          
          .segment-green {
            transform-origin: 256px 256px;
            animation: segmentPulse3 ${speed * 0.8}s ease-in-out infinite;
            animation-delay: ${speed * 0.3}s;
          }
          
          .segment-teal {
            transform-origin: 256px 256px;
            animation: segmentPulse1 ${speed * 0.8}s ease-in-out infinite;
            animation-delay: ${speed * 0.45}s;
          }
          
          .segment-navy {
            transform-origin: 256px 256px;
            animation: segmentPulse2 ${speed * 0.8}s ease-in-out infinite;
            animation-delay: ${speed * 0.6}s;
          }
          
          .segment-light-green {
            transform-origin: 256px 256px;
            animation: segmentPulse3 ${speed * 0.8}s ease-in-out infinite;
            animation-delay: ${speed * 0.75}s;
          }
        `}
      </style>

      <g className="logo-spinner-container">
        {/* Blue arc segment - primary brand color */}
        <path
          className="segment-blue"
          d="M256 64 
             C 340 64 408 115 435 180
             Q 450 220 440 256
             C 430 200 380 160 320 145
             Q 280 135 256 140
             Q 200 150 170 200
             Q 155 230 160 256
             C 145 200 175 130 256 64 Z"
          fill="#0E6CAC"
        />

        {/* Dark blue arc segment */}
        <path
          className="segment-dark-blue"
          d="M450 280
             C 440 340 400 400 340 430
             Q 300 450 256 445
             Q 350 430 400 360
             Q 430 310 420 280
             Q 410 250 430 220
             C 445 250 455 260 450 280 Z"
          fill="#0A3670"
        />

        {/* Green arc segment */}
        <path
          className="segment-green"
          d="M385 195
             C 420 230 430 280 410 330
             Q 395 370 350 395
             Q 390 360 395 310
             Q 398 270 380 240
             Q 365 210 385 195 Z"
          fill="#479D4D"
        />

        {/* Teal arc segment */}
        <path
          className="segment-teal"
          d="M156 340
             C 140 290 150 230 190 180
             Q 220 140 270 125
             Q 210 145 175 190
             Q 145 235 150 290
             Q 155 330 156 340 Z"
          fill="#238C6A"
        />

        {/* Navy arc segment */}
        <path
          className="segment-navy"
          d="M310 130
             C 360 140 400 170 425 215
             Q 440 245 435 280
             Q 420 235 385 200
             Q 350 165 310 155
             Q 275 145 310 130 Z"
          fill="#072A60"
        />

        {/* Light green highlight */}
        <path
          className="segment-light-green"
          d="M265 145
             C 320 135 370 155 400 195
             Q 355 165 305 160
             Q 270 158 250 165
             Q 230 172 265 145 Z"
          fill="#54BF84"
        />

        {/* Center accent marks */}
        <circle cx="256" cy="256" r="12" fill="#0E6CAC" opacity="0.3" />
        <circle cx="256" cy="256" r="6" fill="#238C6A" opacity="0.5" />
      </g>
    </svg>
  );
}

/**
 * ReviuthLogoSpinnerMinimal - A minimal version with just the spinning arc
 */
export function ReviuthLogoSpinnerMinimal({
  size = 32,
  speed = 1.5,
  className = "",
  strokeWidth = 3,
}: ReviuthLogoSpinnerProps & { strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 50 50"
      width={size}
      height={size}
      role="img"
      aria-label="Loading"
      className={className}
      style={{ display: "inline-block", verticalAlign: "middle" }}
    >
      <style>
        {`
          @keyframes minimalSpin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes minimalDash {
            0% { stroke-dashoffset: 126; }
            50% { stroke-dashoffset: 31; }
            100% { stroke-dashoffset: 126; }
          }
          
          .minimal-spinner {
            transform-origin: 25px 25px;
            animation: minimalSpin ${speed}s linear infinite;
          }
          
          .minimal-track {
            opacity: 0.15;
          }
          
          .minimal-arc {
            stroke-dasharray: 126;
            stroke-dashoffset: 31;
            animation: minimalDash ${speed * 1.5}s ease-in-out infinite;
          }
        `}
      </style>

      {/* Track */}
      <circle
        className="minimal-track"
        cx="25"
        cy="25"
        r="20"
        fill="none"
        stroke="#072A60"
        strokeWidth={strokeWidth}
      />

      {/* Spinning arc */}
      <g className="minimal-spinner">
        <circle
          className="minimal-arc"
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="#0E6CAC"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Gradient effect with multiple arcs */}
        <path
          d="M25 5 A20 20 0 0 1 44 30"
          fill="none"
          stroke="#238C6A"
          strokeWidth={strokeWidth * 0.6}
          strokeLinecap="round"
          opacity="0.7"
        />

        <path
          d="M25 5 A20 20 0 0 1 35 10"
          fill="none"
          stroke="#54BF84"
          strokeWidth={strokeWidth * 0.4}
          strokeLinecap="round"
          opacity="0.5"
        />
      </g>
    </svg>
  );
}
