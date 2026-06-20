"use client"
import { useEffect, useState } from "react"

  export function useMounted(delay = 80) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), delay)
    return () => clearTimeout(t)
  }, [])
  return mounted
}

export function fadeUp(mounted: boolean, delay = 0) {
  return `transition-all duration-600 ${delay ? `delay-[${delay}ms]` : ''} ${
    mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
  }`
}

