import { useEffect, useRef, useState } from 'react'

export function useReveal({ threshold = 0.18, once = true } = {}) {
    const ref = useRef(null)
    const [isVisible, setIsVisible] = useState(() => (
        typeof window === 'undefined' || !('IntersectionObserver' in window)
    ))

    useEffect(() => {
        const node = ref.current
        if (!node) return undefined

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true)
                if (once) observer.unobserve(node)
            } else if (!once) {
                setIsVisible(false)
            }
        }, { threshold })

        observer.observe(node)
        return () => observer.disconnect()
    }, [once, threshold])

    return { ref, isVisible }
}
