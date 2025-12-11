 This is a [Next.js](https://nextjs.org) app with basic PWA capabilities (service worker, install prompt, and push notifications).

## Features

- **Next.js App Router** with a simple UI
- **PWA support** via a custom `sw.js` service worker
- **Push notifications** using the Web Push API and VAPID keys

## Getting Started (Development)

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### HTTPS in development (for push notifications)

To properly test push notifications and other PWA features, you should run Next.js over HTTPS locally:

```bash
npx next dev --experimental-https
```

Then open `https://localhost:3000` and accept the self-signed certificate in your browser. This allows the service worker and push notifications to behave more like production.

## Environment Variables

Configure your environment in `.env.local` (or `.env`) using the example in `.env.example`.

Required variables:

- `NEXT_PUBLIC_SITE_URL` – Base URL used by the app and service worker (e.g. `https://localhost:3000` in development or your production URL).
- `NEXT_PUBLIC_VAPID_PUBLIC_KEY` – Public VAPID key used by the browser for Web Push subscriptions.

Make sure these variables are defined before starting the app; otherwise, the app may throw at startup.

## Generating VAPID Keys (for production)

For production, generate VAPID keys using [`web-push`](https://github.com/web-push-libs/web-push):

```bash
npx web-push generate-vapid-keys

# or, if web-push is installed globally
web-push generate-vapid-keys
```

This will output a **public key** and a **private key**:

- Set the **public key** as `NEXT_PUBLIC_VAPID_PUBLIC_KEY` in your frontend env.
- Store the **private key** in your backend/server environment (never expose it to the client).

_____
IMPORTANT NOTE: PWA doesn't work on Brave Browser.
_____
## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

