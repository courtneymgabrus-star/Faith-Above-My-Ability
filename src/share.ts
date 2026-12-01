import type { MouseEvent } from "react";

/** Facebook's share dialog for a page on this site (defaults to the current page). */
export function facebookShareUrl(path = window.location.pathname) {
  const url = new URL(path, window.location.origin).toString();
  return "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url);
}

/** Click handler: open the Facebook share dialog in a small popup, or a new tab if popups are blocked. */
export function openFacebookShare(path?: string) {
  return (e: MouseEvent) => {
    e.preventDefault();
    const href = facebookShareUrl(path);
    // No "noopener" in the features: with it, window.open always returns null and we couldn't
    // tell a blocked popup from an open one. Cut the opener link by hand instead.
    const w = window.open(href, "fama-fb-share", "width=600,height=560");
    if (w) w.opener = null;
    else window.open(href, "_blank", "noopener"); // popup blocked: fall back to a new tab
  };
}
