/**
 * Estimated minutes to read `markdown`.
 * CJK prose is counted by character (about 380 per minute); Latin words keep
 * the usual 230-per-minute estimate. Code blocks, math and HTML are ignored.
 */
export function readingTime(markdown: string | undefined): number {
  const text = (markdown ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/<[^>]+>/g, " ");
  const cjk = (text.match(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g) ?? []).length;
  const words = text
    .replace(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(cjk / 380 + words / 230));
}
