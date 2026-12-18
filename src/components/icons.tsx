// Icons and the logo that more than one section uses.
// An icon used by a single section stays in that section's own file.

type IconProps = { size?: number; color?: string };

export function LogoMark({ width = 34 }: { width?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={(width * 38) / 34}
      viewBox="0 0 34 38"
      fill="none"
    >
      <path
        d="M17 2l14 8.2v17.6L17 36 3 27.8V10.2L17 2z"
        stroke="#E9B44C"
        strokeWidth="2.5"
      />
      <circle cx="17" cy="19" r="5" fill="#24160F" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 18 }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function PinIcon({ size = 20, color = "#8A4016" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      <path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}
