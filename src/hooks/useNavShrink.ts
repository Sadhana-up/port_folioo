import { useEffect, useState } from 'react'

/**
 * Returns true once the user has scrolled past the hero section
 * (we use 100vh as the threshold). Used to shrink the navbar.
 */
export function useNavShrink(): boolean {
  const [shrunk, setShrunk] = useState(false)

  useEffect(() => {
    function check() {
      setShrunk(window.scrollY > window.innerHeight * 0.85)
    }

    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  return shrunk
}
