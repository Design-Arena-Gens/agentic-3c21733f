type IconProps = {
  className?: string;
};

export function YoutubeIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M21.8 8.001a2.75 2.75 0 0 0-1.94-1.944C18.25 5.5 12 5.5 12 5.5s-6.25 0-7.86.557a2.75 2.75 0 0 0-1.94 1.944A28.27 28.27 0 0 0 2 12.005a28.27 28.27 0 0 0 .2 4.004 2.75 2.75 0 0 0 1.94 1.944c1.61.556 7.86.556 7.86.556s6.25 0 7.86-.556a2.75 2.75 0 0 0 1.94-1.944A28.27 28.27 0 0 0 22 12.005a28.27 28.27 0 0 0-.2-4.004Zm-12.8 6.505v-5l5 2.5-5 2.5Z" />
    </svg>
  );
}
