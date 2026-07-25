import React from 'react';

interface BRLogoProps {
  className?: string;
  size?: number;
}

export default function BRLogo({ className = 'w-9 h-9', size }: BRLogoProps) {
  const style = size ? { width: `${size}px`, height: `${size}px` } : undefined;

  return (
    <div className={`relative flex items-center justify-center flex-shrink-0 ${className}`} style={style}>
      <svg
        viewBox="0 0 200 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_10px_rgba(59,130,246,0.6)]"
      >
        <defs>
          <linearGradient id="brShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          <linearGradient id="brTextGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#F3F4F6" />
            <stop offset="100%" stopColor="#93C5FD" />
          </linearGradient>

          <linearGradient id="brArrowGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#60A5FA" />
          </linearGradient>
        </defs>

        {/* Shield Contour Outline with opening on right side */}
        <path
          d="M 32,25 
             L 168,25 
             C 174,25 176,30 176,36 
             L 176,85 
             C 176,132 138,178 100,198 
             C 62,178 24,132 24,85 
             L 24,36 
             C 24,25 32,25 32,25 Z"
          stroke="url(#brShieldGrad)"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Monogram "B" */}
        <path
          d="M 50,52 L 88,52 C 104,52 112,60 112,71 C 112,80 105,87 94,90 C 107,93 114,102 114,115 C 114,128 104,136 86,136 L 50,136 Z"
          fill="none"
          stroke="url(#brTextGrad)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="50"
          y1="90"
          x2="94"
          y2="90"
          stroke="url(#brTextGrad)"
          strokeWidth="11"
        />

        {/* Monogram "R" */}
        <path
          d="M 122,52 L 152,52 C 165,52 172,60 172,71 C 172,82 163,90 148,90 L 122,90 Z"
          fill="none"
          stroke="url(#brTextGrad)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="122"
          y1="52"
          x2="122"
          y2="136"
          stroke="url(#brTextGrad)"
          strokeWidth="13"
          strokeLinecap="round"
        />

        {/* Arrow Leg extending from R through bottom right of shield */}
        <path
          d="M 138,90 L 164,128 L 180,105"
          fill="none"
          stroke="url(#brArrowGrad)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Arrowhead pointing up-right */}
        <path
          d="M 194,84 L 165,108 L 182,126 Z"
          fill="url(#brArrowGrad)"
        />
      </svg>
    </div>
  );
}
