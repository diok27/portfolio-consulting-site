export default function ThesisWords({ words, sr, as: Tag = "h1", className = "" }: { words: [string, string, string]; sr?: string; as?: "h1" | "h2"; className?: string }) {
  return (
    <Tag className={`thesis font-display font-black uppercase ${className}`}>
      {words.map((w, i) => (
        <span key={w} className="thesis-line">
          <span className={i < 2 ? "thesis-photo" : "text-emerald-deep"} style={{ ["--i" as string]: i }}>
            {w}
          </span>
        </span>
      ))}
      {sr && <span className="sr-only"> {sr}</span>}
    </Tag>
  );
}
