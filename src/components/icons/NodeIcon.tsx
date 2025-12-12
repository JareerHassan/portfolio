import type { SVGProps } from "react";

const NodeIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1.87 15.1l-3.23-5.26h-.11l.07-3.48H9.2l-.07 2.22h.1l3.24-5.26h2.89L12 11.25l3.19-5.9h2.88l-5.18 8.61-1.3-2.07-.31.52z" />
  </svg>
);
export default NodeIcon;
