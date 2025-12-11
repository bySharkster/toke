"use client"
import { useEffect, useState } from "react"
import {PushNotificationManager} from "./push-manager"

function InstallPrompt() {
  const [isIOS] = useState(() => {
    if (typeof navigator === "undefined" || typeof window === "undefined") {
      return false
    }
    return /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream
  })

  const [isStandalone, setIsStandalone] = useState(() => {
    if (typeof window === "undefined") {
      return false
    }
    return window.matchMedia('(display-mode: standalone)').matches
  })

  useEffect(() => {
    if (typeof window === "undefined") {
      return
    }

    const mediaQuery = window.matchMedia('(display-mode: standalone)')

    const handleChange = (event: MediaQueryListEvent) => {
      setIsStandalone(event.matches)
    }

    mediaQuery.addEventListener("change", handleChange)

    return () => {
      mediaQuery.removeEventListener("change", handleChange)
    }
  }, [])
 
  if (isStandalone) {
    return null // Don't show install button if already installed
  }
 
  return (
    <div>
      <h3>Install App</h3>
      <button type="button">Add to Home Screen</button>
      {isIOS && (
        <div>
          To install this app on your iOS device, tap the share button
          <span role="img" aria-label="share icon">
            {' '}
            ⎋{' '}
          </span>
          and then &quot;Add to Home Screen&quot;
          <span role="img" aria-label="plus icon">
            {' '}
            ➕{' '}
          </span>.
        </div>
      )}
    </div>
  )
}
 
export default function InstallPushManager() {
  return (
    <div>
      <PushNotificationManager />
      <InstallPrompt />
    </div>
  )
}