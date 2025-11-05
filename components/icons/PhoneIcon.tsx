type IconProps = {
  className?: string;
};

export function PhoneIcon({ className }: IconProps) {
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
        d="M2.25 6.75c0 8.284 6.716 15 15 15H21a.75.75 0 0 0 .75-.75v-2.045a.75.75 0 0 0-.624-.736l-4.383-.731a.75.75 0 0 0-.85.437l-.993 2.32a12.035 12.035 0 0 1-6.862-6.862l2.32-.993a.75.75 0 0 0 .437-.85L9.281 3.624A.75.75 0 0 0 8.545 3H6.75A.75.75 0 0 0 6 3.75v2.25Z"
      />
    </svg>
  );
}
