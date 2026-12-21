import { notFound } from 'next/navigation'

/** Gives unknown addresses the site's own 404, because the app has two root layouts. */
export default function Missing() {
  notFound()
}
