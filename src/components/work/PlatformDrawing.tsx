/* The platform as a line drawing: one job moves across the board without leaving the workspace. */
export function PlatformDrawing({ className }: { className?: string }) {
  const outline = "rgb(245 243 239 / 72%)";
  const faint = "rgb(245 243 239 / 26%)";
  const accent = "var(--marketing-accent-on-dark)";

  return (
    <svg className={className} aria-hidden="true" focusable="false" viewBox="0 0 400 200" fill="none" stroke={outline} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="40" y="16" width="320" height="168" rx="10" fill="#0b1217" />
      <path d="M40 44H360M104 44V184" stroke={faint} />
      <circle cx="58" cy="30" r="5" />
      <path d="M72 30H122M56 62H88" />
      <path d="M56 78H82M56 94H88M56 110H78M330 30H344" stroke={faint} />

      <path d="M120 62H146M202 62H234M284 62H308" />
      <g fill="#111a20">
        <rect x="120" y="116" width="64" height="32" rx="5" />
        <rect x="202" y="116" width="64" height="32" rx="5" />
        <rect x="284" y="76" width="60" height="32" rx="5" />
        <rect x="284" y="116" width="60" height="32" rx="5" />
      </g>
      <path d="M130 128H166M130 137H152M212 128H248M212 137H230M294 88H328M294 97H314M294 128H324M294 137H310" stroke={faint} />

      <rect x="120" y="76" width="64" height="32" rx="5" stroke={faint} strokeDasharray="3 5" />
      <path d="M152 92C164 60 182 58 197 70" stroke={accent} strokeDasharray="1 6" />
      <g transform="translate(202 72) rotate(4 32 16)">
        <rect width="64" height="32" rx="5" fill="#111a20" stroke={accent} />
        <path d="M10 12H46M10 21H30" stroke={accent} />
      </g>
    </svg>
  );
}
