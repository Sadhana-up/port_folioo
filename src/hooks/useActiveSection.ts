import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[]) {
  const key = ids.join('|')
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const observedIds = ['top', ...key.split('|')]
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const id = entry.target.id
          if (id === 'top') {
            setActive(null)
            if (window.location.hash) {
              window.history.replaceState(
                null,
                '',
                window.location.pathname + window.location.search,
              )
            }
          } else {
            setActive(id)
            const nextHash = `#${id}`
            if (window.location.hash !== nextHash) {
              window.history.replaceState(null, '', nextHash)
            }
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [key])

  return active
}
