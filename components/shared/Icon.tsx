const paths = {
  home: "M3.500 11 12 3.500 20.500 11M5.500 9.500V20h13V9.500M9.800 20v-6h4.400v6",
  about: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.500 20.500c0-3.600 3.300-5.500 7.500-5.500s7.500 1.900 7.500 5.500",
  experience: "M5 7.500h14a1.500 1.500 0 0 1 1.500 1.500v9.500A1.500 1.500 0 0 1 19 20H5a1.500 1.500 0 0 1-1.500-1.500V9A1.500 1.500 0 0 1 5 7.500ZM8.500 7.500V5.500A1.500 1.500 0 0 1 10 4h4a1.500 1.500 0 0 1 1.500 1.500v2M3.500 13h17M12 12v2",
  work: "M7.500 7 2.500 12l5 5M16.500 7l5 5-5 5M14 4.500l-4 15",
  teaching: "M12 5 1.800 9.800 12 14.600l10.200-4.800ZM6 12v4.800c1.600 1.500 3.700 2.200 6 2.200s4.400-.7 6-2.200V12M22.200 9.800v5.700",
  awards: "M7 3.500h10v6.500a5 5 0 0 1-10 0ZM7 5.500H3.500V7a3.500 3.500 0 0 0 3.700 3.500M17 5.500h3.500V7a3.500 3.500 0 0 1-3.700 3.500M12 15v5.500M8 20.500h8",
  exposure: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c2.600 2.600 3.800 5.600 3.800 9s-1.200 6.400-3.800 9c-2.600-2.600-3.800-5.600-3.800-9S9.400 5.600 12 3Z",
  contact: "M3.500 5.500h17v13h-17ZM4 6.500l8 6.500 8-6.500",
  previous: "M14.500 5.500 8 12l6.500 6.500",
  next: "M9.500 5.500 16 12l-6.500 6.500",
  pause: "M9 6v12M15 6v12",
  play: "M8 5.500v13L18.500 12Z",
  soundOn: "M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11",
  soundOff: "M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM16 9.500l5 5M21 9.500l-5 5",
  mail: "M3.500 5.500h17v13h-17ZM4 6.500l8 6.500 8-6.500",
  linkedin: "M4 4h16v16H4ZM8 11v5M8 8v.01M12 16v-5M12 13c0-2.500 4-2.700 4 0v3",
  resume: "M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h6",
};

export type IconName = keyof typeof paths;

type Props = { name: IconName; size?: number; stroke?: number; className?: string };

export default function Icon({ name, size = 24, stroke = 1.8, className }: Props) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
