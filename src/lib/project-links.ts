import { ProjectDetail, ProjectLink } from "@/lib/type";

export type ProjectLinkKind = "playstore" | "appstore" | "github" | "web";

/** Guess what a link points at from its URL, so we can show the right icon. */
export function linkKind(url: string): ProjectLinkKind {
  const u = (url || "").toLowerCase();
  if (u.includes("play.google.com")) return "playstore";
  if (u.includes("apps.apple.com") || u.includes("itunes.apple.com"))
    return "appstore";
  if (u.includes("github.com") || u.includes("gitlab.com")) return "github";
  return "web";
}

const DEFAULT_LABEL: Record<ProjectLinkKind, string> = {
  playstore: "Play Store",
  appstore: "App Store",
  github: "Source",
  web: "Link",
};

/** The label to show: the user's own label, or a sensible default. */
export function linkLabel(link: ProjectLink): string {
  return link.label?.trim() || DEFAULT_LABEL[linkKind(link.url)];
}

/** Only the extra links that actually have a URL. Safe for old profiles. */
export function extraLinks(project: Pick<ProjectDetail, "links">) {
  return (project.links ?? []).filter((l) => l && l.url && l.url.trim());
}
