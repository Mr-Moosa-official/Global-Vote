import type { SVGProps } from "react";

const IconWrapper = (props: SVGProps<SVGSVGElement> & { children: React.ReactNode }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <defs>
        <linearGradient id="icon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8000FF" />
            <stop offset="50%" stopColor="#BF40BF" />
            <stop offset="100%" stopColor="#209cff" />
        </linearGradient>
      </defs>
      {props.children}
    </svg>
  );
  
export const DashboardIcon = (props: SVGProps<SVGSVGElement>) => (
    <IconWrapper {...props} stroke="url(#icon-gradient)">
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </IconWrapper>
);
  
export const CandidatesIcon = (props: SVGProps<SVGSVGElement>) => (
    <IconWrapper {...props} stroke="url(#icon-gradient)">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </IconWrapper>
);
  
export const ResultsIcon = (props: SVGProps<SVGSVGElement>) => (
    <IconWrapper {...props} stroke="url(#icon-gradient)">
        <path d="M3 3v18h18" />
        <path d="M18.7 8a6 6 0 0 0-6 6" />
        <path d="M12.7 8a12 12 0 0 0-6 6" />
        <path d="M6.7 8a18 18 0 0 0-6 6" />
    </IconWrapper>
);

export const SecurityIcon = (props: SVGProps<SVGSVGElement>) => (
    <IconWrapper {...props} stroke="url(#icon-gradient)">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    </IconWrapper>
);

export const VoteIcon = (props: SVGProps<SVGSVGElement>) => (
    <IconWrapper {...props} stroke="url(#icon-gradient)">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="url(#icon-gradient)" stroke="none" opacity="0.2" />
        <path d="m9 12 2 2 4-4" stroke="white" strokeWidth="2.5"/>
    </IconWrapper>
)
