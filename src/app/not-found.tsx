"use client"

import Error from "next/error"

// Renders when a route like `/unknown.txt` is requested. Such requests aren't
// matched by the proxy, so `[locale]` receives an invalid value and
// `i18n/request.ts` calls `notFound()` before the localized layout can render.
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <Error statusCode={404} />
      </body>
    </html>
  )
}
