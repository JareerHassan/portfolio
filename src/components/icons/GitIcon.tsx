import type { SVGProps } from "react";

const GitIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 15l-6-6-6 6" />
    <path d="M12 9v12" />
    <circle cx="12" cy="6" r="3" />
  </svg>
);
export default GitIcon;
