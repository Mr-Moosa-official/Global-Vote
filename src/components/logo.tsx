import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="280" height="60" viewBox="0 0 280 60" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <defs>
        <linearGradient id="rainbow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8000FF" />
          <stop offset="20%" stopColor="#BF40BF" />
          <stop offset="40%" stopColor="#209cff" />
          <stop offset="60%" stopColor="#34d399" />
          <stop offset="80%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#ef4444" />
        </linearGradient>
      </defs>
      <path d="M29.98 0C13.42 0 0 13.44 0 30C0 46.56 13.42 60 29.98 60C46.54 60 60 46.56 60 30C60 13.44 46.54 0 29.98 0ZM30 54C16.76 54 6 43.24 6 30C6 16.76 16.76 6 30 6C43.24 6 54 16.76 54 30C54 43.24 43.24 54 30 54Z" fill="url(#rainbow-gradient)"/>
      <path d="M42.8 19.34L35.42 37.3H33.52L26.14 19.34H29.1L34.46 33.72L39.82 19.34H42.8Z" fill="url(#rainbow-gradient)"/>
      <text x="70" y="42" fontFamily="Inter, sans-serif" fontSize="32" fontWeight="bold" fill="white">
        Global Vote
      </text>
    </svg>
  );
}
