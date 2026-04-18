'use client'

import { useEffect, useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import { MatrixRain } from '@/components/MatrixRain'

const KONAMI = [
  'ArrowUp', 'ArrowUp',
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight',
  'ArrowLeft', 'ArrowRight',
  'b', 'a',
]

export function KonamiEgg() {
  const [active, setActive] = useState(false)
  const [sequence, setSequence] = useState<string[]>([])

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (active) return

      setSequence((prev) => {
        const next = [...prev, e.key].slice(-KONAMI.length)
        if (next.join(',') === KONAMI.join(',')) {
          setActive(true)
          return []
        }
        return next
      })
    },
    [active]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  return (
    <AnimatePresence>
      {active && <MatrixRain onClose={() => setActive(false)} />}
    </AnimatePresence>
  )
}
