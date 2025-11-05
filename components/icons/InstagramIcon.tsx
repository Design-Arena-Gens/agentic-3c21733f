type IconProps = {
  className?: string;
};

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.5"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="16" height="16" x="4" y="4" rx="4" />
      <path d="M16 11.37a3.38 3.38 0 1 1-6.76 0 3.38 3.38 0 0 1 6.76 0Z" />
      <path d="M17.5 6.5h.01" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
