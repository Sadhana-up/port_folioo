/**
 * Smooth-scroll to an element by id using Lenis.
 * Falls back to native scrolling if Lenis is not available.
 */
export function scrollToId(id: string, reduced: boolean) {
  const el = document.getElementById(id)
  if (!el) return

  const lenis = window.__lenis
  if (lenis) {
    lenis.scrollTo(`#${id}`, { offset: -80, duration: 1.4 })
    return
  }

  const top = el.getBoundingClientRect().top + window.scrollY - 80
  window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
}
