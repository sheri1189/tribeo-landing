interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className = "h-9 w-9" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Tribeo logo"
    >
      <rect width="48" height="48" rx="13" fill="#5B3DF5" />
      <circle cx="24" cy="17" r="7.5" fill="#FFFFFF" opacity="0.95" />
      <circle cx="16.5" cy="29" r="7.5" fill="#5AA9FF" opacity="0.9" />
      <circle cx="31.5" cy="29" r="7.5" fill="#14B8A6" opacity="0.9" />
      <circle cx="24" cy="24.5" r="3.2" fill="#FFFFFF" />
    </svg>
  );
}

interface LogoProps {
  className?: string;
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="text-[1.35rem] font-extrabold tracking-tight text-text">
        Tribeo
      </span>
    </span>
  );
}
