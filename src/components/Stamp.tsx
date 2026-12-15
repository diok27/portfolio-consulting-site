export function Stamp({
  name,
  sub = "ADMITTED",
  rotate = -8,
  className = "",
  color = "var(--emerald)",
}: {
  name: string;
  sub?: string;
  rotate?: number;
  className?: string;
  color?: string;
}) {
  const id = `arc-${name.replace(/\W/g, "")}`;
  return (
    <svg viewBox="0 0 160 160" className={className} style={{ transform: `rotate(${rotate}deg)`, color }} aria-label={`${name} — ${sub}`}>
      <defs>
        <path id={id} d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
      </defs>
      <circle cx="80" cy="80" r="74" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="80" cy="80" r="46" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text fill="currentColor" fontSize="13" fontWeight="700" letterSpacing="3.2" fontFamily="var(--font-onest), sans-serif">
        <textPath href={`#${id}`} startOffset="0">
          {`${sub} · ${name.toUpperCase()} · ${sub} ·`}
        </textPath>
      </text>
      <text x="80" y="76" textAnchor="middle" fill="currentColor" fontSize={name.length > 8 ? 13 : 17} fontWeight="800" fontFamily="var(--font-onest), sans-serif">
        {name.toUpperCase()}
      </text>
      <text x="80" y="96" textAnchor="middle" fill="currentColor" fontSize="9" letterSpacing="2" fontFamily="var(--font-onest), sans-serif">
        FROM TAS
      </text>
    </svg>
  );
}
