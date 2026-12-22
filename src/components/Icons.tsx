type IconProps = { className?: string };

const base = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

export function Mail({ className }: IconProps) {
  return (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7.5 8.5 5.6 8.5-5.6" />
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function Github({ className }: IconProps) {
  return (
    <svg {...base} fill="currentColor" className={className}>
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.35 4.8-4.58 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

export function Linkedin({ className }: IconProps) {
  return (
    <svg {...base} fill="currentColor" className={className}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95C20.4 8.75 22 10.7 22 14.2V21h-4v-6c0-1.6-.6-2.7-2-2.7-1.15 0-1.9.78-2.2 1.53-.1.27-.13.64-.13 1.02V21H9V9Z" />
    </svg>
  );
}

export function Whatsapp({ className }: IconProps) {
  return (
    <svg {...base} fill="currentColor" className={className}>
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.86 9.86 0 0 0 4.68 1.19h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2Zm5.76 13.9c-.24.68-1.42 1.3-1.96 1.35-.54.06-1.05.24-3.52-.73-2.98-1.17-4.86-4.24-5-4.44-.15-.2-1.19-1.58-1.19-3.01 0-1.44.75-2.14 1.02-2.44.27-.3.58-.37.78-.37.2 0 .4 0 .58.01.19.01.44-.07.68.52.25.6.85 2.07.92 2.22.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.75 1.24 1.61 2.01 1.1.98 2.03 1.29 2.32 1.43.3.15.47.13.65-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.75-.16 1.43Z" />
    </svg>
  );
}

export function Copy({ className }: IconProps) {
  return (
    <svg {...base} width={15} height={15} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M5 15V5.5A2.5 2.5 0 0 1 7.5 3H17" />
    </svg>
  );
}

export function Check({ className }: IconProps) {
  return (
    <svg {...base} width={15} height={15} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function Sun({ className }: IconProps) {
  return (
    <svg {...base} width={15} height={15} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" className={className}>
      <circle cx="12" cy="12" r="4.1" />
      <path d="M12 2.8v2.1M12 19.1v2.1M4.5 12H2.4M21.6 12h-2.1M6.5 6.5 5 5M19 19l-1.5-1.5M17.5 6.5 19 5M5 19l1.5-1.5" />
    </svg>
  );
}

export function Moon({ className }: IconProps) {
  return (
    <svg {...base} width={15} height={15} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" className={className}>
      <path d="M20 14.3A8.4 8.4 0 1 1 9.7 4a6.6 6.6 0 0 0 10.3 10.3Z" />
    </svg>
  );
}

export function Bag({ className }: IconProps) {
  return (
    <svg {...base} width={17} height={17} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4.5 8h15l-1.1 11.2a1.6 1.6 0 0 1-1.6 1.4H7.2a1.6 1.6 0 0 1-1.6-1.4L4.5 8Z" />
      <path d="M8.8 8V6.2a3.2 3.2 0 0 1 6.4 0V8" />
    </svg>
  );
}

export function Gamepad({ className }: IconProps) {
  return (
    <svg {...base} width={17} height={17} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7.5 7.5h9A5.5 5.5 0 0 1 22 13v.6a4.9 4.9 0 0 1-8.9 2.9h-2.2A4.9 4.9 0 0 1 2 13.6V13a5.5 5.5 0 0 1 5.5-5.5Z" />
      <path d="M7.6 11v3.4M5.9 12.7h3.4M16.2 11.6h.01M18.3 13.6h.01" />
    </svg>
  );
}

export function Film({ className }: IconProps) {
  return (
    <svg {...base} width={17} height={17} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2.8" y="4.5" width="18.4" height="15" rx="2.6" />
      <path d="M7.6 4.5v15M16.4 4.5v15M2.8 12h18.4" />
    </svg>
  );
}

export function Code({ className }: IconProps) {
  return (
    <svg {...base} width={17} height={17} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m8.5 8-4.5 4 4.5 4M15.5 8l4.5 4-4.5 4" />
    </svg>
  );
}

export function Layers({ className }: IconProps) {
  return (
    <svg {...base} width={17} height={17} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3 8.5 4.6L12 12.2 3.5 7.6 12 3Z" />
      <path d="m4.2 12.4 7.8 4.2 7.8-4.2M4.2 16.9l7.8 4.2 7.8-4.2" />
    </svg>
  );
}

export function Palette({ className }: IconProps) {
  return (
    <svg {...base} width={17} height={17} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 21a9 9 0 1 1 9-9c0 2.2-1.9 3-3.4 3H16a2.2 2.2 0 0 0-1.6 3.7c.5.6.3 2.3-2.4 2.3Z" />
      <path d="M7.4 10.2h.01M10.4 7.2h.01M14.4 7.6h.01M17.4 10.4h.01" />
    </svg>
  );
}

export function Wrench({ className }: IconProps) {
  return (
    <svg {...base} width={17} height={17} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15.6 3.6a4.9 4.9 0 0 0-5.9 6.2L3.8 15.7a2 2 0 0 0 2.8 2.8l5.9-5.9a4.9 4.9 0 0 0 6.2-5.9L15.9 9.5 14 7.6l2.6-2.6Z" />
    </svg>
  );
}
