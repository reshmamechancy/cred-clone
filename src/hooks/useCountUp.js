import { useEffect, useState } from 'react'

// custom hook for animated number counting
// first version used setInterval(()=>setN(n+1)) — was super janky for large numbers
// switched to rAF + easeOutCubic, way smoother
export default function useCountUp(target, duration = 1800) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let frame
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      // easeOutCubic — slows down nicely at the end
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(target * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return value
}
