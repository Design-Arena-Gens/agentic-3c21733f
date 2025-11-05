type IconProps = {
  className?: string;
};

export function TruckIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 17.25c0 .414-.336.75-.75.75h-1.5a2.25 2.25 0 0 1-2.25-2.25v-6A2.25 2.25 0 0 1 6.75 7.5H9m0 0V4.875C9 4.392 9.392 4 9.875 4h5.25c.483 0 .875.392.875.875v2.138M9 7.5h6m0 0h1.95c.298 0 .58.133.77.36l2.27 2.79c.145.178.22.4.22.63V15a1.5 1.5 0 0 1-1.5 1.5h-.75M16.5 16.5v-9.75m0 9.75A2.25 2.25 0 1 0 21 18.75a2.25 2.25 0 0 0-4.5 0Zm-7.5 0A2.25 2.25 0 1 0 3 18.75a2.25 2.25 0 0 0 6 0Z"
      />
    </svg>
  );
}
