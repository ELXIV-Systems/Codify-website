export const PAGE_SCROLL_ID = "page-scroll";

export function getScroller(): HTMLElement | Window {
  return document.getElementById(PAGE_SCROLL_ID) ?? window;
}
export function getCutPx(): number {
  const el = document.getElementById(PAGE_SCROLL_ID);
  if (!el) return 0;
  const cut = parseFloat(getComputedStyle(el).getPropertyValue("--cut"));
  const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
  return cut * rootSize;
}