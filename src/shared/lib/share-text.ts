type Line = string | number | false | null | undefined;

/** Puts each part on its own line and leaves out the empty ones. */
export function shareLines(...lines: Line[]) {
  return lines.filter(Boolean).join("\n");
}

/** A heading with its lines below, or nothing when there are none. */
export function shareSection(heading: string, lines: string[]) {
  return lines.length > 0 && `\n${heading}\n${lines.join("\n")}`;
}
