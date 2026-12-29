import { useEffect } from "react";

/** Sets the browser-tab title and search description for the current page. */
export function usePageMeta(title: string, description: string, { noindex = false } = {}) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);

    if (!noindex) return;
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => robots.remove();
  }, [title, description, noindex]);
}
