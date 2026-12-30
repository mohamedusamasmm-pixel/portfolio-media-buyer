/** Renders `text` with the first occurrence of `accent` set in the italic serif. */
export function Accent({ text, accent }: { text: string; accent?: string }) {
  if (!accent) return <>{text}</>;
  const i = text.indexOf(accent);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <em className="serif-accent">{accent}</em>
      {text.slice(i + accent.length)}
    </>
  );
}
