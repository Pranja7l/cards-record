export function SpadeIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`spade-icon ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2C12 2 5 9 5 13C5 16.866 8.134 20 12 20C15.866 20 19 16.866 19 13C19 9 12 2 12 2Z" />
      <path d="M10 19C10 19 9 22 12 22C15 22 14 19 14 19H10Z" />
    </svg>
  );
}
