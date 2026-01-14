import { SVGProps } from 'react';

export function PongalPotIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M8 22a2 2 0 01-2-2V4" />
      <path d="M6 6h2" />
      <path d="M6 10h2" />
      <path d="M6 14h2" />
      <path d="M6 18h2" />
      <path d="M12 4v16a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2h-2a2 2 0 01-2-2V8a2 2 0 012-2h2a2 2 0 012 2v2" />
    </svg>
  );
}
