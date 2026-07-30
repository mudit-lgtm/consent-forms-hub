import { Fragment } from "react";
import { AppLink } from "./AppLink";

const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/**
 * Renders a string containing markdown-style internal links:
 * `[anchor text](/some-path/)`. Everything else is plain text.
 */
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  LINK.lastIndex = 0;
  while ((m = LINK.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <AppLink key={`${m.index}-${m[2]}`} to={m[2]} className="underline underline-offset-2">
        {m[1]}
      </AppLink>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>{p}</Fragment>
      ))}
    </>
  );
}
