import { useEffect, useRef, useState } from 'react'

export default function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -100px 0px' }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const reveal = `motion-safe:transition motion-safe:duration-700 motion-safe:ease-out ${
    visible ? '' : 'motion-safe:translate-y-6 motion-safe:opacity-0'
  }`

  return [ref, reveal]
}