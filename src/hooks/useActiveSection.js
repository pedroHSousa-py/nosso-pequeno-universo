import { useEffect, useState } from 'react'

/** Descobre qual seção está mais visível na tela (para a navegação). */
export function useActiveSection(ids, enabled = true) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    if (!enabled) return
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids, enabled])
  return active
}
