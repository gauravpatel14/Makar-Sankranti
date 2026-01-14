import { SVGProps } from 'react';

export function BonfireIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M12 4c-3 3-3 6-1 10a4 4 0 1 0 5-8c-2-2-4-2-4-2z" />
      <path d="M12 4c-3 3-3 6-1 10a4 4 0 1 0 5-8c-2-2-4-2-4-2z" transform="rotate(60 12 12)" />
      <path d="M12 4c-3 3-3 6-1 10a4 4 0 1 0 5-8c-2-2-4-2-4-2z" transform="rotate(120 12 12)" />
      <path d="M6 22L18 22" />
      <path d="M8 20L16 20" />
    </svg>
  );
}
