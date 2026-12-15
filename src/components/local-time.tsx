'use client'

import { useEffect, useState } from 'react'

const format = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Africa/Cairo',
})

/** The current time in Cairo, rendered only on the client to avoid a hydration mismatch. */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const update = () => setTime(format.format(new Date()))
    update()
    const id = setInterval(update, 30_000)
    return () => clearInterval(id)
  }, [])

  return <span suppressHydrationWarning>{time ?? '--:--'} Cairo</span>
}
