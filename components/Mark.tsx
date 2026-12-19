export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="17" height="17" stroke="currentColor" strokeWidth="1.6" />
      <rect x="12" y="12" width="17" height="17" fill="currentColor" />
    </svg>
  );
}
