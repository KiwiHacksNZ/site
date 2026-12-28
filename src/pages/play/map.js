// Keep the selected world when following a short map link or an old bookmark.
export function GET({ url, redirect }) {
  return redirect(`/play/survival/map/${url.search}`, 301);
}
