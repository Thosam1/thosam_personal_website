import { prefersReducedMotion } from '@/animations/gsapAnimations'

/**
 * Some things on the homepage move once by themselves, to show that they can be clicked.
 * Once per visit, and never again after someone has clicked. Returns the cleanup for an effect.
 */
export function hintOnce(key: string, wait: number, play: () => void) {
    const timer = setTimeout(() => {
        if (prefersReducedMotion()) return
        try {
            if (localStorage.getItem(`used-${key}`) || sessionStorage.getItem(`hinted-${key}`)) return
            sessionStorage.setItem(`hinted-${key}`, 'true')
        } catch { /* Storage can be blocked. Then the hint comes back next time. */ }
        play()
    }, wait)
    return () => clearTimeout(timer)
}

export function markUsed(key: string) {
    try { localStorage.setItem(`used-${key}`, 'true') } catch { /* see above */ }
}
