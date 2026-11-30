import React from 'react';

interface ToothIconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

export const ToothIcon: React.FC<ToothIconProps> = ({ className = 'w-4 h-4', ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3C8.5 3 6 5.2 6 8.5c0 2.8 1.2 5.4 2.2 8.7.4 1.4 1.5 1.8 2.1.5.7-1.6 1.1-2.7 1.7-2.7s1 1.1 1.7 2.7c.6 1.3 1.7.9 2.1-.5 1-3.3 2.2-5.9 2.2-8.7C18 5.2 15.5 3 12 3Z" />
      <path d="M9.5 6.8c1-.6 2.5-.6 3.8 0" />
    </svg>
  );
};
