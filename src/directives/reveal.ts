import type { Directive } from 'vue'

// `v-reveal` fades an element up once, when it first enters the viewport.
// `v-reveal="2"` delays it by two steps of 70 ms, to stagger the items of a row or list.
// The styles are in src/style.css (.reveal); they show everything at once for users who ask for reduced motion.
let observer: IntersectionObserver | undefined

function watcher(): IntersectionObserver {
  observer ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('is-visible')
      observer?.unobserve(entry.target)
    }
  }, { threshold: 0.15 })
  return observer
}

export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, { value }) {
    el.classList.add('reveal')
    el.style.setProperty('--reveal-delay', `${(value ?? 0) * 70}ms`)
    watcher().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
