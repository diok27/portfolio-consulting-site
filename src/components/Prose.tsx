import { Fragment, type ReactNode } from "react";

function inline(s: string): ReactNode {
  return s.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : <Fragment key={i}>{p}</Fragment>,
  );
}

export function parse(body: string) {
  const blocks = body.trim().split(/\n\s*\n/);
  const toc: { id: string; t: string }[] = [];
  const chunk = (lines: string[], key: string) => {
    if (!lines.length) return null;
    if (lines.every((l) => l.startsWith("- ")))
      return (
        <ul key={key}>
          {lines.map((l, j) => (
            <li key={j}>{inline(l.slice(2))}</li>
          ))}
        </ul>
      );
    if (lines.every((l) => /^\d+\. /.test(l)))
      return (
        <ol key={key}>
          {lines.map((l, j) => (
            <li key={j}>{inline(l.replace(/^\d+\. /, ""))}</li>
          ))}
        </ol>
      );
    return <p key={key}>{inline(lines.join(" "))}</p>;
  };
  const out = blocks.map((b, i) => {
    const lines = b.trim().split("\n").map((l) => l.trim());
    if (lines[0].startsWith("## ")) {
      const t = lines[0].slice(3);
      const id = `b${toc.length + 1}`;
      toc.push({ id, t });
      return (
        <Fragment key={i}>
          <h2 id={id}>{t}</h2>
          {chunk(lines.slice(1), `${i}b`)}
        </Fragment>
      );
    }
    if (lines[0].startsWith("### "))
      return (
        <Fragment key={i}>
          <h3>{lines[0].slice(4)}</h3>
          {chunk(lines.slice(1), `${i}b`)}
        </Fragment>
      );
    return chunk(lines, String(i));
  });
  return { nodes: out, toc };
}
