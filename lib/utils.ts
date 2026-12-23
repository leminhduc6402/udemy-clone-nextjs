export { cn } from "cn";

export function extractYoutubeId(url?: string | null): string | null {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.replace(/^www\./, "");

    if (hostname === "youtu.be") {
      return parsed.pathname.slice(1).split("/")[0] || null;
    }

    if (hostname === "youtube.com" || hostname === "m.youtube.com") {
      const watchId = parsed.searchParams.get("v");
      if (watchId) return watchId;

      const segments = parsed.pathname.split("/").filter(Boolean);
      if (
        (segments[0] === "embed" || segments[0] === "shorts") &&
        segments[1]
      ) {
        return segments[1];
      }
    }
  } catch {
    return null;
  }

  return null;
}
