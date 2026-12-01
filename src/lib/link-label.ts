export function splitTrailingArrow(label: string): {
  text: string;
  arrow?: string;
} {
  const match = label.match(/^(.*?)\s*([→↗])$/);
  if (!match) {
    return { text: label };
  }
  return { text: match[1], arrow: match[2] };
}
