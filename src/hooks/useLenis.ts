/**
 * Smooth-scroll to an element by id using native browser scrolling.
 * Respects `scroll-padding-top` on `html` and `prefers-reduced-motion`.
 */
export function scrollToId(id: string, reduced: boolean) {
  const el = document.getElementById(id)
  if (!el) return

  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}
