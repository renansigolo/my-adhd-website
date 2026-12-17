import { notFound } from "next/navigation"

// This route only exists to render `[locale]/not-found.tsx` for unknown paths,
// so there is no navigation to validate as instant
export const instant = false

export default function CatchAllPage() {
  notFound()
}
