export const onPages = import.meta.env.MODE === "pages";

export function sitePath(path: string) {
  if (!path.startsWith("/")) return path;
  return import.meta.env.BASE_URL.replace(/\/$/, "") + path;
}
