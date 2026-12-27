import { useEffect } from 'react'

// Cards rise into place as they scroll into view, one after the other across each row.
const useRise = () => {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined
    document.documentElement.classList.add('js')
    const timers = []
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        target.style.setProperty('--d', `${i * 0.09}s`)
        target.classList.add('in')
        io.unobserve(target)
        // Once a card has landed, give it back its own hover styles.
        if (!target.matches('.about_me')) {
          timers.push(setTimeout(() => target.classList.remove('rise', 'in'), 1000 + i * 90))
        }
      })
    }, { rootMargin: '0px 0px -8% 0px' })
    document.querySelectorAll('.about_me,.experience_container>div,.service,.project_item').forEach((el) => {
      el.classList.add('rise')
      io.observe(el)
    })
    return () => { io.disconnect(); timers.forEach(clearTimeout) }
  }, [])
}

export default useRise
