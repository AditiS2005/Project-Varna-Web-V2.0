/** Restrict smooth navigation to existing anchors on this exact page. */
export function getLocalAnchor(href, currentHref) {
  try {
    const current = new URL(currentHref);
    const target = new URL(href, current);
    if (
      target.origin !== current.origin ||
      target.pathname !== current.pathname ||
      target.search !== current.search ||
      !target.hash
    )
      return null;
    return { hash: target.hash, id: decodeURIComponent(target.hash.slice(1)) };
  } catch {
    return null;
  }
}
