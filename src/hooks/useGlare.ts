import { useEffect, useRef } from 'react'

export function useGlare(
  elements: HTMLDivElement[],
  speed = 0.3
) {
  const rafRef = useRef(0)

  useEffect(() => {
    const updateGlow = (_time: number) => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop
      const height = window.innerHeight

      elements.forEach((element, i) => {
        if (!element) return
        const sectionTop = element.getBoundingClientRect().top + scrollY
        const sectionBottom = sectionTop + element.clientHeight
        const viewportTop = 0
        const viewportBottom = height

        if (sectionTop > viewportBottom || sectionBottom < viewportTop) return

        const progress = (scrollY - sectionTop) / (height * 0.5)
        const offset = progress * height * speed * (i % 2 === 0 ? 1 : -1)
        element.style.transform = `translate3d(0, ${offset}px, 0)`
      })

      rafRef.current = requestAnimationFrame(updateGlow)
    }

    updateGlow(0)
    return () => {
      cancelAnimationFrame(rafRef.current)
    }
  }, [elements, speed])
}