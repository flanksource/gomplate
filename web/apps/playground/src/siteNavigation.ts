export function navigate(href: string) {
  const url = new URL(href, location.href);
  if (url.href !== location.href) history.pushState(null, "", url);
  window.dispatchEvent(new Event("gomplate:navigate"));
}

export function followSiteLink(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
  if (!link || link.target || link.hasAttribute("download") || !link.closest("#app")) return;
  if (link.origin !== location.origin || link.pathname !== location.pathname) return;
  // The editor owns its encoded language and input hashes.
  if (link.getAttribute("href")?.startsWith("#") && !link.closest(".gp-home")) return;
  event.preventDefault();
  navigate(link.href);
}
