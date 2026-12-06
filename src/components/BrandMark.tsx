import { BRAND_NAME } from '../config/brand';

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <a
      href="#workspace"
      className={`inline-flex items-center gap-2.5 text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded-lg ${className}`}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="26"
          height="26"
          rx="8"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.25"
        />
        <circle cx="14" cy="14" r="6.5" stroke="#0284C7" strokeWidth="1.5" strokeOpacity="0.35" />
        <circle cx="14" cy="14" r="2.5" fill="#0F172A" />
        <path
          d="M15.8 15.8L20.5 18.2L17.9 18.9L17.2 21.5L15.8 15.8Z"
          fill="#0284C7"
        />
      </svg>
      <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
        {BRAND_NAME}
      </span>
    </a>
  );
}
