export const PAGE_SCROLL_ID = "page-scroll";

export function getScroller(): HTMLElement | Window {
  return document.getElementById(PAGE_SCROLL_ID) ?? window;
}

// Bottom edge of the menu/logo bar, including the open mobile menu.
export function getHeaderCutPx(): number {
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  if (!header) return 0;

  let bottom = header.getBoundingClientRect().bottom;
  const menu = document.getElementById("main-menu");
  if (menu && getComputedStyle(menu).display !== "none") {
    bottom = Math.max(bottom, menu.getBoundingClientRect().bottom);
  }
  return Math.max(0, bottom);
}

export function getCutPx(): number {
  const el = document.getElementById(PAGE_SCROLL_ID);
  if (el) {
    const cut = parseFloat(getComputedStyle(el).getPropertyValue("--cut"));
    const rootSize = parseFloat(
      getComputedStyle(document.documentElement).fontSize,
    );
    if (!Number.isNaN(cut) && cut > 0) return cut * rootSize;
  }
  return getHeaderCutPx();
}