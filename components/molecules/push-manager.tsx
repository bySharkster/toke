"use client"
import { useCallback, useEffect, useState } from "react"
import { sendNotification, subscribeUser, unsubscribeUser } from "@/app/actions"
import { urlBase64ToUint8Array } from "@/helpers/url-to-string"


export function PushNotificationManager() {
  const [subscription, setSubscription] = useState<PushSubscription | null>(null)
  const [message, setMessage] = useState('')
  const [isSupported, setIsSupported] = useState(false)


  const registerServiceWorker = useCallback(async () => {
    const registration = await navigator.serviceWorker.register('/sw.js', {
      scope: '/',
      updateViaCache: 'none',
    })
    const sub = await registration.pushManager.getSubscription()
    setSubscription(sub)
  }, [])

  useEffect(() => {
    const supported =
      typeof window !== 'undefined' &&
      typeof navigator !== 'undefined' &&
      'serviceWorker' in navigator &&
      'PushManager' in window

    setIsSupported(supported)
  }, [])

  useEffect(() => {
    if (isSupported) {
      registerServiceWorker()
    }
  }, [isSupported, registerServiceWorker])

  async function subscribeToPush() {
    const registration = await navigator.serviceWorker.ready
    const sub = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(
        process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!
      ),
    })
    setSubscription(sub)
    const serializedSub = JSON.parse(JSON.stringify(sub))
    await subscribeUser(serializedSub)
  }
 
  async function unsubscribeFromPush() {
    await subscription?.unsubscribe()
    setSubscription(null)
    await unsubscribeUser()
  }
 
  async function sendTestNotification() {
    if (subscription) {
      await sendNotification(message)
      setMessage('')
    }
  }
 
  if (!isSupported) {
    return <div>Push notifications are not supported in this browser.</div>
  }
 
  return (
    <div>
      <h3>Push Notifications</h3>
      {subscription ? (
        <>
          <div>You are subscribed to push notifications.</div>
          <button type="button" onClick={unsubscribeFromPush}>Unsubscribe</button>
          <input
            type="text"
            placeholder="Enter notification message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="button" onClick={sendTestNotification}>Send Test</button>
        </>
      ) : (
        <>
          <div>You are not subscribed to push notifications.</div>
          <button type="button" onClick={subscribeToPush}>Subscribe</button>
        </>
      )}
    </div>
  )
}